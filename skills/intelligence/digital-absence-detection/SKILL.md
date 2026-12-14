---
name: digital-absence-detection
description: Lazarus Dev digital absence detection operational skill.
---
# digital-absence-detection
Read AGENTS.md and knowledge/services.md before execution.
Trigger/input: candidate.
Method: Search name variants, location, domain and public bio links; report NOT_FOUND rather than no website; conflicting results become UNKNOWN.
Output: website status and checked URLs. Include evidence references, confidence and blockers when relevant.
Quality gate: Missing website field alone is insufficient.
Failure: return incomplete or blocked with reason; do not invent missing data or perform unapproved external actions.
