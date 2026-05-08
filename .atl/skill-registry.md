# Skill Registry - front-clinica

This registry lists the AI skills available for this project.

## User Skills

| Skill | Trigger | Description |
|-------|---------|-------------|
| work-unit-commits | implementing a change, preparing commits, splitting PRs, or planning chained or stacked PRs. | Structure commits as deliverable work units instead of file-type batches. |
| judgment-day | "judgment day", "judgment-day", "review adversarial", "dual review", "doble review", "juzgar", "que lo juzguen". | Parallel adversarial review protocol. |
| issue-creation | creating a GitHub issue, reporting a bug, or requesting a feature. | Issue creation workflow for Agent Teams Lite. |
| comment-writer | drafting or posting feedback, review comments, maintainer replies, Slack messages, or GitHub comments. | Write warm, direct, human comments for PRs, issues, etc. |
| cognitive-doc-design | writing guides, READMEs, RFCs, onboarding docs, architecture docs, or review-facing documentation. | Design documentation that reduces reader cognitive load. |
| gentle-ai-chained-pr | PR would exceed 400 changed lines, when planning chained PRs, stacked PRs, or reviewable slices. | Split large changes into chained or stacked pull requests. |
| branch-pr | creating a pull request, opening a PR, or preparing changes for review. | PR creation workflow for Agent Teams Lite. |

## Project Conventions

No project-specific convention files (GEMINI.md, agents.md, etc.) were found in the root.

## Compact Rules

### work-unit-commits
- Structure commits as deliverable work units.
- Keep tests and docs beside the code they verify.

### judgment-day
- Launch two independent blind judge sub-agents for review.
- Synthesize findings and apply fixes.

### issue-creation
- Follow the issue-first enforcement system.

### comment-writer
- Write warm, direct, human comments.

### cognitive-doc-design
- Use progressive disclosure, chunking, and signposting.

### gentle-ai-chained-pr
- Split PRs exceeding 400 lines.

### branch-pr
- Follow the issue-first enforcement system for PRs.
