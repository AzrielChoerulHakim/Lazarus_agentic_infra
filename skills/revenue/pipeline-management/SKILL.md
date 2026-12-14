---
name: pipeline-management
description: Lazarus Dev pipeline management operational skill.
---
# pipeline-management
Read AGENTS.md and knowledge/services.md before execution.
Trigger/input: ledger and event.
Method: Apply state transitions and append events only after confirmed outcomes; reconcile ambiguous sends.
Output: new state or blocker. Include evidence references, confidence and blockers when relevant.
Quality gate: No advancing on assumptions.
Failure: return incomplete or blocked with reason; do not invent missing data or perform unapproved external actions.
