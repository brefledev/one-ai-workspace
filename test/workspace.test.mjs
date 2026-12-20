import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  copyFileSync,
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  checkWorkspace,
  countLines,
  extractMarkdownLinks,
  installHooks,
  NOW_MAX_LINES,
  NOW_WARN_LINES,
  scanSecretsInText,
  syncWorkspace,
} from '../scripts/workspace.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CLI_PATH = join(REPO_ROOT, 'scripts', 'workspace.mjs');
const HOOK_PATH = join(REPO_ROOT, '.githooks', 'pre-commit');
const HAS_GIT = spawnSync('git', ['--version'], { encoding: 'utf8' }).status === 0;

function makeTempDir(prefix = 'oaw-test-') {
  return mkdtempSync(join(tmpdir(), prefix));
}

function createFixtureWorkspace(dir) {
  for (const sub of ['projects', 'inbox', 'notes', 'archive', 'private', 'local', 'scripts', '.githooks']) {
    mkdirSync(join(dir, sub), { recursive: true });
  }

  writeFileSync(
    join(dir, '.gitignore'),
    'private/*\n!private/README.md\nlocal/*\n!local/.gitkeep\n.obsidian/\n',
    'utf8'
  );
  writeFileSync(join(dir, 'AGENTS.md'), '# Workspace Rules\n\n1. Stay concise.\n2. Check work before finishing.\n', 'utf8');
  writeFileSync(join(dir, 'ME.md'), '# About Me\n\n- **Name:** Sam Patel\n', 'utf8');
  writeFileSync(
    join(dir, 'NOW.md'),
    '# NOW — Active Focus\n\nUpdated: 2026-12-19\n\n## Active Work\n\n- **First project** | Owner: Me | Status: Active | Next: Review [notes](notes/README.md).\n',
    'utf8'
  );
  writeFileSync(join(dir, 'TOOLS.md'), '# Tools\n\n| App | Status |\n|---|---|\n| Git | Verified |\n', 'utf8');
  writeFileSync(join(dir, 'README.md'), '# Workspace\n\nSee [NOW.md](NOW.md) and [SETUP.md](SETUP.md).\n', 'utf8');
  writeFileSync(join(dir, 'SETUP.md'), '# Setup\n\nRun setup.\n', 'utf8');
  writeFileSync(join(dir, 'projects', 'README.md'), '# Projects\n', 'utf8');
  writeFileSync(join(dir, 'inbox', 'README.md'), '# Inbox\n', 'utf8');
  writeFileSync(join(dir, 'notes', 'README.md'), '# Notes\n', 'utf8');
  writeFileSync(join(dir, 'archive', 'README.md'), '# Archive\n', 'utf8');
  writeFileSync(join(dir, 'private', 'README.md'), '# Private\n', 'utf8');
  writeFileSync(join(dir, 'local', '.gitkeep'), '', 'utf8');

  copyFileSync(CLI_PATH, join(dir, 'scripts', 'workspace.mjs'));
  copyFileSync(HOOK_PATH, join(dir, '.githooks', 'pre-commit'));

  syncWorkspace({ root: dir });
}

function git(cwd, args, extraEnv = {}) {
  const res = spawnSync('git', args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, ...extraEnv },
  });
  if (res.status !== 0) {
    throw new Error(`git ${args.join(' ')} failed: ${res.stderr || res.stdout || res.error?.message}`);
  }
  return res.stdout.trim();
}

function initGitRepo(cwd, extraEnv = {}) {
  git(cwd, ['init', '-b', 'main'], extraEnv);
  git(cwd, ['config', 'user.name', 'Test User'], extraEnv);
  git(cwd, ['config', 'user.email', 'test@example.com'], extraEnv);
  git(cwd, ['config', 'commit.gpgsign', 'false'], extraEnv);
}

function makeDirLink(target, linkPath) {
  const type = process.platform === 'win32' ? 'junction' : 'dir';
  symlinkSync(target, linkPath, type);
}

function tryMakeFileSymlink(target, linkPath) {
  try {
    symlinkSync(target, linkPath, 'file');
    return true;
  } catch (error) {
    // Windows without Developer Mode may forbid file symlinks (EPERM)
    if (error && (error.code === 'EPERM' || error.code === 'EACCES')) return false;
    throw error;
  }
}

describe('one-ai-workspace script', () => {
  let isolatedGitCfgDir;
  let origGitConfigGlobal;
  let origGitConfigNoSystem;

  // Isolate all tests from host machine global/system Git settings (such as a global core.hooksPath)
  before(() => {
    isolatedGitCfgDir = makeTempDir('oaw-git-iso-');
    const emptyCfg = join(isolatedGitCfgDir, 'gitconfig');
    writeFileSync(emptyCfg, '', 'utf8');
    origGitConfigGlobal = process.env.GIT_CONFIG_GLOBAL;
    origGitConfigNoSystem = process.env.GIT_CONFIG_NOSYSTEM;
    process.env.GIT_CONFIG_GLOBAL = emptyCfg;
    process.env.GIT_CONFIG_NOSYSTEM = '1';
  });

  after(() => {
    if (origGitConfigGlobal === undefined) delete process.env.GIT_CONFIG_GLOBAL;
    else process.env.GIT_CONFIG_GLOBAL = origGitConfigGlobal;
    if (origGitConfigNoSystem === undefined) delete process.env.GIT_CONFIG_NOSYSTEM;
    else process.env.GIT_CONFIG_NOSYSTEM = origGitConfigNoSystem;
    if (isolatedGitCfgDir) rmSync(isolatedGitCfgDir, { recursive: true, force: true });
  });

  it('passes check on this repository without touching private/ or local/', () => {
    const res = checkWorkspace({ root: REPO_ROOT });
    assert.equal(res.ok, true, `Unexpected errors: ${res.errors.join('; ')}`);
  });

  it('syncs mirrors safely: preserves custom Copilot, rejects escaping junctions, dangling symlinks, and hardlinks', () => {
    const dir = makeTempDir();
    const outside = makeTempDir('oaw-outside-');
    try {
      createFixtureWorkspace(dir);

      // Custom unmanaged Copilot instructions stay untouched on ordinary sync
      mkdirSync(join(dir, '.github'), { recursive: true });
      const customCopilot = '# Custom Copilot Rules\nKeep my custom rules.\n';
      writeFileSync(join(dir, '.github', 'copilot-instructions.md'), customCopilot, 'utf8');

      writeFileSync(join(dir, 'AGENTS.md'), '# Rules\n\n1. Updated rule.\n', 'utf8');
      const driftBefore = checkWorkspace({ root: dir });
      assert.equal(driftBefore.ok, false);
      assert.ok(driftBefore.errors.some((e) => e.includes('GEMINI.md')));

      syncWorkspace({ root: dir });
      assert.equal(readFileSync(join(dir, '.github', 'copilot-instructions.md'), 'utf8'), customCopilot);
      assert.equal(readFileSync(join(dir, 'GEMINI.md'), 'utf8'), '# Rules\n\n1. Updated rule.\n');

      // Explicitly passing --with-copilot refuses to overwrite custom file without --force
      assert.throws(() => syncWorkspace({ root: dir, withCopilot: true }), /Refusing to overwrite custom/);
      syncWorkspace({ root: dir, withCopilot: true, force: true });
      assert.match(readFileSync(join(dir, '.github', 'copilot-instructions.md'), 'utf8'), /Generated by scripts\/workspace\.mjs/);

      // Reject hardlinked GEMINI.md pointing at an external file
      const externalFile = join(outside, 'external.txt');
      writeFileSync(externalFile, 'DO NOT OVERWRITE\n', 'utf8');
      rmSync(join(dir, 'GEMINI.md'));
      linkSync(externalFile, join(dir, 'GEMINI.md'));
      assert.throws(() => syncWorkspace({ root: dir }), /hardlinked file/);
      assert.equal(readFileSync(externalFile, 'utf8'), 'DO NOT OVERWRITE\n');
      rmSync(join(dir, 'GEMINI.md'));

      // Reject dangling file symlink at GEMINI.md when OS permits file symlinks
      const danglingTarget = join(outside, 'never-created.md');
      if (tryMakeFileSymlink(danglingTarget, join(dir, 'GEMINI.md'))) {
        assert.throws(() => syncWorkspace({ root: dir }), /symbolic link|junction/i);
        assert.equal(existsSync(danglingTarget), false);
        rmSync(join(dir, 'GEMINI.md'));
      }
      syncWorkspace({ root: dir });

      // Reject writing through a junction/symlink escaping the workspace
      rmSync(join(dir, '.cursor', 'rules'), { recursive: true, force: true });
      makeDirLink(outside, join(dir, '.cursor', 'rules'));
      assert.throws(() => syncWorkspace({ root: dir }), /symbolic link|junction|outside workspace/i);
      assert.equal(existsSync(join(outside, 'workspace.mdc')), false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
      rmSync(outside, { recursive: true, force: true });
    }
  });

  it('enforces NOW.md caps, invalid UTF-8 rejection, AGENTS.md 24 KB limit, UTF-16 detection, and build-folder warning', () => {
    const dir = makeTempDir();
    try {
      createFixtureWorkspace(dir);
      assert.equal(countLines('a\nb\n'), 2);
      assert.equal(countLines('a\r\nb\r\n'), 2);

      // Soft warning past 80 lines
      const softLines = Array.from({ length: NOW_WARN_LINES + 5 }, (_, i) => `- item ${i + 1}`).join('\n') + '\n';
      writeFileSync(join(dir, 'NOW.md'), softLines, 'utf8');
      const warnRes = checkWorkspace({ root: dir });
      assert.equal(warnRes.ok, true);
      assert.equal(warnRes.warnings.length, 1);

      // Hard failure past 100 lines
      const hardLines = Array.from({ length: NOW_MAX_LINES + 1 }, (_, i) => `- item ${i + 1}`).join('\n') + '\n';
      writeFileSync(join(dir, 'NOW.md'), hardLines, 'utf8');
      assert.equal(checkWorkspace({ root: dir }).ok, false);

      // Invalid UTF-8 bytes in NOW.md fail cleanly
      writeFileSync(join(dir, 'NOW.md'), Buffer.from([0x23, 0x20, 0xff, 0xfe, 0x80, 0x0a]));
      const badUtf8Res = checkWorkspace({ root: dir });
      assert.equal(badUtf8Res.ok, false);
      assert.ok(badUtf8Res.errors.some((e) => e.includes('not valid UTF-8')));

      // UTF-16LE BOM NOW.md fails both encoding and line cap checks
      const utf16Now = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(hardLines, 'utf16le')]);
      writeFileSync(join(dir, 'NOW.md'), utf16Now);
      const utf16Res = checkWorkspace({ root: dir });
      assert.equal(utf16Res.ok, false);
      assert.ok(utf16Res.errors.some((e) => e.includes('utf16le')));
      assert.ok(utf16Res.errors.some((e) => e.includes('NOW.md exceeds the hard cap')));

      // Reset NOW.md and test AGENTS.md > 24,000 bytes
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- ok\n', 'utf8');
      writeFileSync(join(dir, 'AGENTS.md'), 'a'.repeat(24001) + '\n', 'utf8');
      assert.throws(() => syncWorkspace({ root: dir }), /24000-byte/);
      assert.equal(checkWorkspace({ root: dir }).ok, false);

      // Build folder produces a warning
      writeFileSync(join(dir, 'AGENTS.md'), '# Rules\n', 'utf8');
      syncWorkspace({ root: dir });
      mkdirSync(join(dir, 'node_modules', 'pkg'), { recursive: true });
      const buildWarn = checkWorkspace({ root: dir });
      assert.equal(buildWarn.ok, true);
      assert.ok(buildWarn.warnings.some((w) => w.includes('node_modules')));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('detects nested .git dirs, oversized files, multilingual UTF-16 secrets, private/README.md secrets, and broken .git config', () => {
    const dir = makeTempDir();
    try {
      createFixtureWorkspace(dir);

      const fakeGoogleDash = 'AIza' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7-';
      const fakeGh = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';
      const fakeAws = 'AKIA' + '1234567890ABCDEF';
      const hits = scanSecretsInText(
        `g=${fakeGoogleDash}\ngh=${fakeGh}\naws=${fakeAws}\nsafe=sk-customer-service-training-manual\n`,
        'notes/test.md'
      );
      assert.equal(hits.length, 3, `Expected 3 secret hits, got: ${hits.join('; ')}`);
      assert.ok(hits.every((h) => !h.includes(fakeGh) && !h.includes(fakeAws) && !h.includes(fakeGoogleDash)));

      // Secret embedded inside multilingual BOM-less UTF-16LE (mostly non-ASCII CJK/Cyrillic)
      const multilingual = '日本語のメモとПривет мирとΕλληνικά '.repeat(20) + `tok=${fakeGh}\n`;
      writeFileSync(join(dir, 'notes', 'u16-multi.txt'), Buffer.from(multilingual, 'utf16le'));
      const multiRes = checkWorkspace({ root: dir });
      assert.equal(multiRes.ok, false);
      assert.ok(multiRes.errors.some((e) => e.includes('notes/u16-multi.txt')));
      rmSync(join(dir, 'notes', 'u16-multi.txt'));

      // Secret inside private/README.md is scanned and caught
      writeFileSync(join(dir, 'private', 'README.md'), `# Private\n\nleak=${fakeGh}\n`, 'utf8');
      const privReadmeRes = checkWorkspace({ root: dir });
      assert.equal(privReadmeRes.ok, false);
      assert.ok(privReadmeRes.errors.some((e) => e.includes('private/README.md')));
      writeFileSync(join(dir, 'private', 'README.md'), '# Private\n', 'utf8');

      // Broken link containing a secret in query string redacts the secret in diagnostics and JSON
      writeFileSync(join(dir, 'notes', 'leaky-link.md'), `[bad](missing.md?key=${fakeGh})\n`, 'utf8');
      const cliLeak = spawnSync(process.execPath, [CLI_PATH, 'check', '--json', '--root', dir], { encoding: 'utf8' });
      assert.equal(cliLeak.status, 1);
      assert.equal(cliLeak.stdout.includes(fakeGh), false);
      assert.equal(cliLeak.stderr.includes(fakeGh), false);
      rmSync(join(dir, 'notes', 'leaky-link.md'));

      // Oversized file inside local/ is ignored, inside notes/ fails
      writeFileSync(join(dir, 'local', 'big.bin'), Buffer.alloc(2 * 1024 * 1024 + 10));
      assert.equal(checkWorkspace({ root: dir }).ok, true);
      writeFileSync(join(dir, 'notes', 'big.bin'), Buffer.alloc(2 * 1024 * 1024 + 10));
      assert.equal(checkWorkspace({ root: dir }).ok, false);
      rmSync(join(dir, 'notes', 'big.bin'));

      // Invalid .git/config fails full check loudly instead of silently skipping Git checks
      if (HAS_GIT) {
        initGitRepo(dir);
        writeFileSync(join(dir, '.git', 'config'), '[core\nbroken syntax\n', 'utf8');
        const badGitRes = checkWorkspace({ root: dir });
        assert.equal(badGitRes.ok, false);
        assert.ok(badGitRes.errors.some((e) => e.includes('Git metadata exists at .git')));
        rmSync(join(dir, '.git'), { recursive: true, force: true });
      }

      // Nested .git directory fails
      mkdirSync(join(dir, 'projects', 'app', '.git'), { recursive: true });
      const nestedRes = checkWorkspace({ root: dir });
      assert.equal(nestedRes.ok, false);
      assert.ok(nestedRes.errors.some((e) => e.includes('Nested Git directory')));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('parses parens, ref links, .MD files, long lines, unmatched brackets, and stays linear-time on []( spam', () => {
    const sample = [
      'Unmatched [open bracket before [ok](ok(1).md) and [ref-link][r1] and [ext](https://example.com).',
      'Inline code `[ignored](missing-inline.md)` stays ignored.',
      '```markdown',
      '[ignored-fence](missing-fence.md)',
      '```',
      '<!-- [ignored-comment](missing-comment.md) -->',
      '[r1]: notes/ref-target.md',
    ].join('\n');
    const extracted = extractMarkdownLinks(sample);
    assert.deepEqual(
      extracted.map((l) => l.path).sort(),
      ['notes/ref-target.md', 'ok(1).md']
    );

    // Performance: repeated '[]( ' (16,000x), '[](<' (128,000x), and '[' (80,000x) must run in linear time
    const t0 = Date.now();
    extractMarkdownLinks('[]( '.repeat(16000));
    extractMarkdownLinks('[](<'.repeat(128000));
    extractMarkdownLinks('['.repeat(80000));
    const elapsedMs = Date.now() - t0;
    assert.ok(elapsedMs < 350, `Link parser took too long: ${elapsedMs}ms`);

    // Nested link inside plain brackets (`[draft: [valid](missing.md)]`) must be extracted
    assert.deepEqual(
      extractMarkdownLinks('[draft: [valid](missing.md)]').map((l) => l.path),
      ['missing.md']
    );

    // Line exceeding 100,000 chars still catches a broken link at the end
    const longLine = `${'a'.repeat(105000)} [late](late-missing.md)`;
    const longLinks = extractMarkdownLinks(longLine);
    assert.deepEqual(longLinks.map((l) => l.path), ['late-missing.md']);

    const dir = makeTempDir();
    const outside = makeTempDir('oaw-link-out-');
    try {
      createFixtureWorkspace(dir);
      writeFileSync(join(dir, 'notes', 'ok(1).md'), '# OK\n', 'utf8');
      writeFileSync(join(dir, 'notes', 'UPPER.MD'), 'Valid [paren](ok(1).md) and [broken][ref]\n\n[ref]: nope.md\n', 'utf8');
      const upperRes = checkWorkspace({ root: dir });
      assert.equal(upperRes.ok, false);
      assert.ok(upperRes.errors.some((e) => e.includes('Broken link in notes/UPPER.MD:3')));
      assert.equal(upperRes.errors.some((e) => e.includes('ok(1)')), false);

      // Junction pointing outside workspace fails full link check
      writeFileSync(join(outside, 'secret.md'), '# Outside\n', 'utf8');
      makeDirLink(outside, join(dir, 'notes', 'ext-link'));
      writeFileSync(join(dir, 'notes', 'UPPER.MD'), 'See [out](ext-link/secret.md)\n', 'utf8');
      const escapeRes = checkWorkspace({ root: dir });
      assert.equal(escapeRes.ok, false);
      assert.ok(escapeRes.errors.some((e) => e.includes('outside workspace')));
    } finally {
      rmSync(dir, { recursive: true, force: true });
      rmSync(outside, { recursive: true, force: true });
    }
  });

  it('invokes CLI correctly when scripts/ is accessed through a junction or symlink', () => {
    const dir = makeTempDir('oaw-cli-link-');
    try {
      createFixtureWorkspace(dir);
      const linkedScripts = join(dir, 'scripts-link');
      makeDirLink(join(dir, 'scripts'), linkedScripts);

      writeFileSync(join(dir, 'GEMINI.md'), '# drifted\n', 'utf8');
      const res = spawnSync(process.execPath, [join(linkedScripts, 'workspace.mjs'), 'check', '--root', dir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /Instruction drift in GEMINI\.md/);

      const badFlag = spawnSync(process.execPath, [CLI_PATH, 'check', '--nope'], { encoding: 'utf8' });
      assert.equal(badFlag.status, 2);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('validates complete staged index: rm+add -N, renames, deletions, non-ASCII, Private/, UTF-16, invalid UTF-8, and missing blobs', { skip: !HAS_GIT }, () => {
    const dir = makeTempDir('oaw-staged-');
    try {
      createFixtureWorkspace(dir);
      initGitRepo(dir);
      git(dir, ['config', 'core.ignorecase', 'false']);
      git(dir, ['add', '.']);
      git(dir, ['commit', '-m', 'Initial workspace']);

      // 1. git rm --cached ME.md + git add -N ME.md (both DA and DD after deleting working file) fail commit!
      git(dir, ['rm', '--cached', 'ME.md']);
      git(dir, ['add', '-N', 'ME.md']);
      const rmItaRes = checkWorkspace({ root: dir, staged: true });
      assert.equal(rmItaRes.ok, false);
      assert.ok(rmItaRes.errors.some((e) => e.includes('Missing required core file in commit: ME.md')));

      rmSync(join(dir, 'ME.md'));
      const ddItaRes = checkWorkspace({ root: dir, staged: true });
      assert.equal(ddItaRes.ok, false);
      assert.ok(ddItaRes.errors.some((e) => e.includes('Missing required core file in commit: ME.md')));
      git(dir, ['reset', '--hard', 'HEAD']);

      // 2. Partially staged oversized NOW.md fails even after shrinking working tree
      const bloated = Array.from({ length: 105 }, (_, i) => `- task ${i + 1}`).join('\n') + '\n';
      writeFileSync(join(dir, 'NOW.md'), bloated, 'utf8');
      git(dir, ['add', 'NOW.md']);
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- small\n', 'utf8');
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);

      // 3. Invalid UTF-8 NOW.md fails in staged mode
      writeFileSync(join(dir, 'NOW.md'), Buffer.from([0x23, 0x20, 0xc3, 0x28, 0x0a]));
      git(dir, ['add', 'NOW.md']);
      const badUtf8Staged = checkWorkspace({ root: dir, staged: true });
      assert.equal(badUtf8Staged.ok, false);
      assert.ok(badUtf8Staged.errors.some((e) => e.includes('not valid UTF-8')));
      git(dir, ['reset', '--hard', 'HEAD']);

      // 4. Renaming NOW.md or GEMINI.md fails
      git(dir, ['mv', 'NOW.md', 'archive/NOW.md']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);

      git(dir, ['mv', 'GEMINI.md', 'archive/GEMINI.md']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);

      // 5. Deleting a linked target breaks incoming link in NOW.md
      git(dir, ['rm', 'notes/README.md']);
      const brokenIncoming = checkWorkspace({ root: dir, staged: true });
      assert.equal(brokenIncoming.ok, false);
      assert.ok(brokenIncoming.errors.some((e) => e.includes('Broken link in committed NOW.md')));
      git(dir, ['reset', '--hard', 'HEAD']);

      // 6. Non-ASCII filename passes even when removed from working tree; new intent-to-add fails
      writeFileSync(join(dir, 'notes', 'Résumé & ideas.md'), '# Ideas\n', 'utf8');
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- See [ideas](notes/R%C3%A9sum%C3%A9%20%26%20ideas.md).\n', 'utf8');
      git(dir, ['add', 'notes/Résumé & ideas.md', 'NOW.md']);
      rmSync(join(dir, 'notes', 'Résumé & ideas.md'));
      const nonAsciiRes = checkWorkspace({ root: dir, staged: true });
      assert.equal(nonAsciiRes.ok, true, `Unexpected errors: ${nonAsciiRes.errors.join('; ')}`);
      git(dir, ['reset', '--hard', 'HEAD']);

      writeFileSync(join(dir, 'notes', 'ita.md'), '# Not staged yet\n', 'utf8');
      git(dir, ['add', '-N', 'notes/ita.md']);
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- See [ita](notes/ita.md).\n', 'utf8');
      git(dir, ['add', 'NOW.md']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);
      rmSync(join(dir, 'notes', 'ita.md'), { force: true });

      // 7. Link into private/ fails without suggesting staging; Private/notes.md blocked
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- See [secret](private/bank.md).\n', 'utf8');
      git(dir, ['add', 'NOW.md']);
      const privLink = checkWorkspace({ root: dir, staged: true });
      assert.equal(privLink.ok, false);
      assert.equal(privLink.warnings.some((w) => w.includes('stage')), false);
      git(dir, ['reset', '--hard', 'HEAD']);

      const blobOid = git(dir, ['hash-object', '-w', '--stdin']);
      git(dir, ['update-index', '--add', '--cacheinfo', `100644,${blobOid},Private/notes.md`]);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);

      // 8. Root-relative escaping link (/notes/../../outside.md) blocked in staged mode
      writeFileSync(join(dir, 'NOW.md'), '# NOW\n\n- See [out](/notes/../../outside.md).\n', 'utf8');
      git(dir, ['add', 'NOW.md']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, false);
      git(dir, ['reset', '--hard', 'HEAD']);

      // 9. Multilingual BOM-less UTF-16 secret caught in staged mode
      const fakeGh = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';
      const multi = '日本語のテキストとПривет '.repeat(25) + `tok=${fakeGh}\n`;
      writeFileSync(join(dir, 'notes', 'u16-staged.txt'), Buffer.from(multi, 'utf16le'));
      git(dir, ['add', 'notes/u16-staged.txt']);
      const stagedU16 = checkWorkspace({ root: dir, staged: true });
      assert.equal(stagedU16.ok, false);
      assert.ok(stagedU16.errors.some((e) => e.includes('Possible secret') && e.includes('notes/u16-staged.txt')));
      git(dir, ['reset', '--hard', 'HEAD']);
      rmSync(join(dir, 'notes', 'u16-staged.txt'), { force: true });

      // 10. Index entry pointing at missing Git object fails loudly
      const missingOid = '1'.repeat(40);
      git(dir, ['update-index', '--add', '--cacheinfo', `100644,${missingOid},notes/corrupt.md`]);
      const corruptRes = checkWorkspace({ root: dir, staged: true });
      assert.equal(corruptRes.ok, false);
      assert.ok(corruptRes.errors.some((e) => e.includes('Unreadable Git object for staged file: notes/corrupt.md')));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('chunks large staged blob batches without hitting ENOBUFS (>130 MiB aggregate)', { skip: !HAS_GIT }, () => {
    const dir = makeTempDir('oaw-batch-');
    try {
      createFixtureWorkspace(dir);
      initGitRepo(dir);
      git(dir, ['add', '.']);
      git(dir, ['commit', '-m', 'Initial']);

      // Stage 65 distinct ~2,040 KiB files (~132 MiB aggregate, each under 2 MiB limit)
      const baseChunk = Buffer.alloc(2040 * 1024, 0x61); // 'a'
      for (let i = 0; i < 65; i += 1) {
        const tag = Buffer.from(`file-${String(i).padStart(3, '0')}\n`, 'utf8');
        tag.copy(baseChunk, 0);
        const oid = spawnSync('git', ['-C', dir, 'hash-object', '-w', '--stdin'], {
          input: baseChunk,
          encoding: 'utf8',
        }).stdout.trim();
        git(dir, ['update-index', '--add', '--cacheinfo', `100644,${oid},notes/big-${i}.txt`]);
      }

      const res = checkWorkspace({ root: dir, staged: true });
      assert.equal(res.ok, true, `Expected chunked batch check to pass, got: ${res.errors.join('; ')}`);
      assert.ok(res.stats.filesScanned >= 65);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('installs hooks safely: rejects parent repos, global hooksPath, pre-push hooks, and linked worktree overrides without mutating main', { skip: !HAS_GIT }, () => {
    const parent = makeTempDir('oaw-hooks-parent-');
    const globalCfgDir = makeTempDir('oaw-global-cfg-');
    try {
      const globalCfgFile = join(globalCfgDir, 'gitconfig');
      writeFileSync(globalCfgFile, '', 'utf8');

      // Parent Git repo with workspace unzipped inside a child folder
      initGitRepo(parent);
      const child = join(parent, 'unzipped-workspace');
      createFixtureWorkspace(child);
      assert.throws(() => installHooks({ root: child }), /inside another Git repository/);

      // Standalone repo with existing pre-push hook (must refuse without --force!)
      const standalone = makeTempDir('oaw-hooks-standalone-');
      const wtDir = join(makeTempDir('oaw-hooks-wt-parent-'), 'wt');
      try {
        createFixtureWorkspace(standalone);
        initGitRepo(standalone);
        git(standalone, ['add', '.']);
        git(standalone, ['commit', '-m', 'Init']);

        writeFileSync(join(standalone, '.git', 'hooks', 'pre-push'), '#!/bin/sh\nexit 0\n', 'utf8');
        assert.throws(() => installHooks({ root: standalone }), /pre-push/);

        // Linked worktree with worktree-specific core.hooksPath: failed --force MUST NOT mutate main's local config!
        git(standalone, ['config', 'extensions.worktreeConfig', 'true']);
        git(standalone, ['worktree', 'add', '-b', 'wt-branch', wtDir]);
        git(wtDir, ['config', '--worktree', 'core.hooksPath', '.wt-hooks']);
        assert.throws(() => installHooks({ root: wtDir, force: true }), /worktree-specific core\.hooksPath/);
        const mainLocalAfter = spawnSync('git', ['-C', standalone, 'config', '--local', '--get', 'core.hooksPath'], {
          encoding: 'utf8',
        });
        assert.notEqual(mainLocalAfter.status, 0, 'Failed worktree install mutated main checkout local config!');

        // Clean force install on standalone succeeds
        const forced = installHooks({ root: standalone, force: true });
        assert.equal(forced.ok, true);
        assert.equal(installHooks({ root: standalone }).alreadyInstalled, true);
      } finally {
        rmSync(standalone, { recursive: true, force: true });
        rmSync(dirname(wtDir), { recursive: true, force: true });
      }

      // Global core.hooksPath respected by CLI subprocess
      const withGlobal = makeTempDir('oaw-hooks-global-');
      try {
        createFixtureWorkspace(withGlobal);
        initGitRepo(withGlobal);
        writeFileSync(globalCfgFile, '[core]\n\thooksPath = /tmp/my-global-hooks\n', 'utf8');
        const refuseGlobal = spawnSync(process.execPath, [CLI_PATH, 'install-hooks', '--root', withGlobal], {
          encoding: 'utf8',
          env: { ...process.env, GIT_CONFIG_GLOBAL: globalCfgFile, GIT_CONFIG_NOSYSTEM: '1' },
        });
        assert.equal(refuseGlobal.status, 1);
        assert.match(refuseGlobal.stderr, /Refusing to override existing git core\.hooksPath/);
      } finally {
        rmSync(withGlobal, { recursive: true, force: true });
      }
    } finally {
      rmSync(parent, { recursive: true, force: true });
      rmSync(globalCfgDir, { recursive: true, force: true });
    }
  });

  it('enforces real .githooks/pre-commit end-to-end and fails closed when script or node is missing', { skip: !HAS_GIT }, () => {
    const dir = makeTempDir('oaw-e2e-hook-');
    try {
      createFixtureWorkspace(dir);
      initGitRepo(dir);
      installHooks({ root: dir });
      git(dir, ['add', '.']);
      git(dir, ['commit', '-m', 'Initial clean workspace']);

      // 1. Secret commit blocked
      const fakeToken = 'ghp_' + 'Z1y2X3w4V5u6T7s8R9q0P1o2N3m4L5k6';
      writeFileSync(join(dir, 'notes', 'oops.md'), `token=${fakeToken}\n`, 'utf8');
      git(dir, ['add', 'notes/oops.md']);
      const blockedSecret = spawnSync('git', ['commit', '-m', 'Should fail'], { cwd: dir, encoding: 'utf8' });
      assert.notEqual(blockedSecret.status, 0);
      assert.match(blockedSecret.stderr + blockedSecret.stdout, /Possible secret/);

      // 2. Missing scripts/workspace.mjs fails closed
      const backupScript = readFileSync(join(dir, 'scripts', 'workspace.mjs'), 'utf8');
      rmSync(join(dir, 'scripts', 'workspace.mjs'));
      const blockedMissingScript = spawnSync('git', ['commit', '-m', 'Should fail closed'], {
        cwd: dir,
        encoding: 'utf8',
      });
      assert.notEqual(blockedMissingScript.status, 0);
      assert.match(blockedMissingScript.stderr + blockedMissingScript.stdout, /scripts\/workspace\.mjs is missing/);
      writeFileSync(join(dir, 'scripts', 'workspace.mjs'), backupScript, 'utf8');

      // 3. Missing node on PATH fails closed
      const nodeDir = dirname(process.execPath).toLowerCase();
      const filteredPath = (process.env.PATH || '')
        .split(process.platform === 'win32' ? ';' : ':')
        .filter((entry) => entry && !entry.toLowerCase().includes(nodeDir))
        .join(process.platform === 'win32' ? ';' : ':');
      const blockedNoNode = spawnSync('git', ['commit', '-m', 'Should fail without node'], {
        cwd: dir,
        encoding: 'utf8',
        env: { ...process.env, PATH: filteredPath, Path: filteredPath },
      });
      assert.notEqual(blockedNoNode.status, 0);
      assert.match(blockedNoNode.stderr + blockedNoNode.stdout, /Node\.js is not on PATH/);

      // 4. Clean commit succeeds
      writeFileSync(join(dir, 'notes', 'oops.md'), '# Notes\n\nSafe note.\n', 'utf8');
      git(dir, ['add', 'notes/oops.md']);
      const allowed = spawnSync('git', ['commit', '-m', 'Add safe note'], { cwd: dir, encoding: 'utf8' });
      assert.equal(allowed.status, 0, allowed.stderr || allowed.stdout);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('supports end-to-end setup cleanup and project archival with zero broken links', () => {
    const dir = makeTempDir('oaw-setup-archive-');
    try {
      createFixtureWorkspace(dir);

      mkdirSync(join(dir, 'projects', 'bakery-site'), { recursive: true });
      writeFileSync(
        join(dir, 'projects', 'bakery-site', 'STATUS.md'),
        '# Bakery Site\n\nUpdated: 2026-12-19\nStatus: Active\nCode repo: ~/Code/bakery-site\n',
        'utf8'
      );
      writeFileSync(
        join(dir, 'projects', 'README.md'),
        '# Projects\n\n| Project | Status File | External Code Repo |\n|---|---|---|\n| Bakery Site | [STATUS.md](bakery-site/STATUS.md) | `~/Code/bakery-site` |\n',
        'utf8'
      );
      writeFileSync(
        join(dir, 'NOW.md'),
        '# NOW — Active Focus\n\nUpdated: 2026-12-19\n\n## Active Work\n\n- **Bakery Site** | Owner: Me | Status: Active | Next: Review copy ([STATUS](projects/bakery-site/STATUS.md)).\n',
        'utf8'
      );
      writeFileSync(join(dir, 'archive', 'SETUP.md'), readFileSync(join(dir, 'SETUP.md'), 'utf8'), 'utf8');
      rmSync(join(dir, 'SETUP.md'));
      writeFileSync(
        join(dir, 'README.md'),
        '# My Workspace\n\n- [NOW.md](NOW.md)\n- [Projects](projects/README.md)\n- [Setup Guide](archive/SETUP.md)\n',
        'utf8'
      );

      const postSetup = checkWorkspace({ root: dir });
      assert.equal(postSetup.ok, true, `Post-setup failed: ${postSetup.errors.join('; ')}`);

      mkdirSync(join(dir, 'archive', 'bakery-site'), { recursive: true });
      copyFileSync(
        join(dir, 'projects', 'bakery-site', 'STATUS.md'),
        join(dir, 'archive', 'bakery-site', 'STATUS.md')
      );
      rmSync(join(dir, 'projects', 'bakery-site'), { recursive: true, force: true });
      writeFileSync(join(dir, 'projects', 'README.md'), '# Projects\n\n*(No active projects.)*\n', 'utf8');
      writeFileSync(
        join(dir, 'NOW.md'),
        '# NOW — Active Focus\n\nUpdated: 2026-12-19\n\n## Recently Finished\n\n- **Bakery Site** (Dec 19): Launched ([archived status](archive/bakery-site/STATUS.md)).\n',
        'utf8'
      );

      const postArchive = checkWorkspace({ root: dir });
      assert.equal(postArchive.ok, true, `Post-archive failed: ${postArchive.errors.join('; ')}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('syncs and validates shared skills across .agents/skills and .claude/skills while preserving custom skills', () => {
    const dir = makeTempDir('oaw-skills-');
    try {
      createFixtureWorkspace(dir);

      // Custom unmanaged skill in .claude/skills/ must NEVER be deleted or overwritten by ordinary sync
      mkdirSync(join(dir, '.claude', 'skills', 'my-custom'), { recursive: true });
      const customBody = '---\nname: my-custom\ndescription: Custom local skill\n---\n\n# Custom\n';
      writeFileSync(join(dir, '.claude', 'skills', 'my-custom', 'SKILL.md'), customBody, 'utf8');

      // Add a canonical shared skill under skills/
      mkdirSync(join(dir, 'skills', 'demo-skill'), { recursive: true });
      writeFileSync(
        join(dir, 'skills', 'demo-skill', 'SKILL.md'),
        '---\nname: demo-skill\ndescription: Demo shared skill\n---\n\n# Demo\n\nFollow steps.\n',
        'utf8'
      );

      // Before sync: check must report missing mirrors
      const beforeSync = checkWorkspace({ root: dir });
      assert.equal(beforeSync.ok, false);
      assert.ok(beforeSync.errors.some((e) => e.includes('.agents/skills/demo-skill/SKILL.md')));
      assert.ok(beforeSync.errors.some((e) => e.includes('.claude/skills/demo-skill/SKILL.md')));

      // Sync creates valid YAML-frontmatter mirrors (line 1 starts with '---') and keeps custom skill intact
      syncWorkspace({ root: dir });
      const syncedClaude = readFileSync(join(dir, '.claude', 'skills', 'demo-skill', 'SKILL.md'), 'utf8');
      assert.ok(syncedClaude.startsWith('---\n'));
      assert.match(syncedClaude, /Generated by scripts\/workspace\.mjs from skills\/demo-skill\/SKILL\.md/);
      assert.equal(readFileSync(join(dir, '.claude', 'skills', 'my-custom', 'SKILL.md'), 'utf8'), customBody);
      assert.equal(checkWorkspace({ root: dir }).ok, true);

      // Missing frontmatter description fails validation
      writeFileSync(join(dir, 'skills', 'demo-skill', 'SKILL.md'), '---\nname: demo-skill\n---\n\n# No desc\n', 'utf8');
      assert.throws(() => syncWorkspace({ root: dir }), /description:/);
      assert.equal(checkWorkspace({ root: dir }).ok, false);

      // Restore valid skill, then delete canonical skill -> check detects orphan, sync cleans managed orphan only
      writeFileSync(
        join(dir, 'skills', 'demo-skill', 'SKILL.md'),
        '---\nname: demo-skill\ndescription: Demo shared skill\n---\n\n# Demo\n',
        'utf8'
      );
      syncWorkspace({ root: dir });
      rmSync(join(dir, 'skills', 'demo-skill'), { recursive: true, force: true });
      const orphanRes = checkWorkspace({ root: dir });
      assert.equal(orphanRes.ok, false);
      assert.ok(orphanRes.errors.some((e) => e.includes('Orphaned synced skill mirror')));

      syncWorkspace({ root: dir });
      assert.equal(existsSync(join(dir, '.agents', 'skills', 'demo-skill')), false);
      assert.equal(existsSync(join(dir, '.claude', 'skills', 'demo-skill')), false);
      assert.equal(readFileSync(join(dir, '.claude', 'skills', 'my-custom', 'SKILL.md'), 'utf8'), customBody);
      assert.equal(checkWorkspace({ root: dir }).ok, true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('enforces staged skill parity and catches staged skill drift or orphans', { skip: !HAS_GIT }, () => {
    const dir = makeTempDir('oaw-skills-staged-');
    try {
      createFixtureWorkspace(dir);
      mkdirSync(join(dir, 'skills', 'handoff'), { recursive: true });
      writeFileSync(
        join(dir, 'skills', 'handoff', 'SKILL.md'),
        '---\nname: handoff\ndescription: Save session state\n---\n\n# Handoff\n',
        'utf8'
      );
      syncWorkspace({ root: dir });
      initGitRepo(dir);
      git(dir, ['add', '.']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, true);
      git(dir, ['commit', '-m', 'Initial with skills']);

      // Edit canonical skill and stage without syncing mirrors -> staged check fails
      writeFileSync(
        join(dir, 'skills', 'handoff', 'SKILL.md'),
        '---\nname: handoff\ndescription: Updated description\n---\n\n# Handoff\n',
        'utf8'
      );
      git(dir, ['add', 'skills/handoff/SKILL.md']);
      const driftRes = checkWorkspace({ root: dir, staged: true });
      assert.equal(driftRes.ok, false);
      assert.ok(driftRes.errors.some((e) => e.includes('Staged skill drift')));

      // Sync and stage mirrors -> passes
      syncWorkspace({ root: dir });
      git(dir, ['add', '.agents/skills/handoff/SKILL.md', '.claude/skills/handoff/SKILL.md']);
      assert.equal(checkWorkspace({ root: dir, staged: true }).ok, true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
