# Two-Model Review Loop

Because every AI tool reads the same files in this folder, you can have one model draft or build and a second model review the saved result with zero shared conversation bias.

## When a second model pays off

Use a second-opinion pass on high-stakes or outward-facing work:

- Important emails, proposals, articles, or public docs.
- Contracts, invoices, or checklists where missing one number hurts.
- Code changes, scripts, or safety rules in an external code repo.

Skip it for quick rough notes or low-stakes brainstorming.

## Simple three-step loop

1. **Model A builds and saves:** Finish the draft or change in your first AI app and save it to disk inside `projects/<project>/` (or your external code repo).
2. **Model B reviews cold:** Open a fresh chat in a second AI tool pointing at the same folder and paste:

> Read `projects/<project>/STATUS.md` and `<target-file>`. Review it with fresh eyes against the goal in `STATUS.md`. List only concrete errors, missing facts, unclear wording, or edge cases, with exact line numbers and fixes. Do not edit files yet.

3. **Fix and verify:** Apply only the valid catches, then re-read the final file (or run checks) before sharing or shipping.
