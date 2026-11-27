# Bearly There development instructions

## Product and phase boundaries

- Work on one approved phase at a time. Ask the product owner to review major product, art, and architecture decisions. End each phase with the changes, decision rationale, verification, limitations, manual review steps, and proposed next phase. Wait for approval before starting the next phase.
- Design for small, achievable real-world experiences, user choice, and a welcoming return after time away. Keep challenges curated and honor-based. Avoid streak penalties, competitive rankings, guilt-based reminders, and companion care requirements.
- Inspect existing work and preserve behavior outside the requested change. Run the relevant checks and document limitations before handing off.

## Git checkpoints

- Inspect `git status --short --branch` and the existing diff before work. Stage only files that belong to the current checkpoint and review `git diff --cached` before committing. Keep credentials, private data, and unrelated changes out of commits.
- Make a descriptive commit after each independently reviewable, verified change. Record a checkpoint before starting a separate risky change and at the end of each approved phase if work remains uncommitted. Use a separate branch for larger experiments.
- Push verified checkpoints to `origin` on the working branch at the end of a work session. Report the branch, commit IDs, and any pending push. Preserve published history and use `git revert` to undo a shared commit when requested.
