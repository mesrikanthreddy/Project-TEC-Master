## A report is a reproducible record

A forensic report should let a reader understand the question, the work performed, the evidence examined, and the limits of the conclusion. Write for two audiences at once: decision-makers need a concise account of impact and next steps; another examiner needs enough detail to reproduce the analysis.

Keep contemporaneous notes. Record dates and time zones, evidence identifiers, hashes, tool names and versions, commands or settings, errors, and the path from observation to finding. Preserve source outputs so a reviewer can distinguish the raw artifact from your interpretation.

## Separate observation, inference, and opinion

An **observation** reports what an artifact or tool output shows. An **inference** explains a reasonable interpretation and its alternatives. An **opinion** may require a stated method, assumptions, and professional basis.

| Weak statement | More defensible statement |
| --- | --- |
| “The user stole the file.” | “The file-system record shows `finance_export.csv` was deleted at 22:13 UTC; this record does not identify the person or motive.” |
| “The host was infected.” | “The capture contains repeated DNS queries from the host; endpoint corroboration is still required to attribute the traffic to a process.” |
| “The evidence is authentic.” | “The SHA-256 digest of the working copy matches the supplied acquisition manifest.” |

Avoid overstating what hashes, timestamps, or tool labels establish. State competing explanations and confidence limits when they matter.

## A useful report structure

1. **Executive summary:** question, key findings, impact, and recommended action.
2. **Authority and scope:** systems, evidence, time range, and exclusions.
3. **Evidence and preservation:** identifiers, custody, acquisition method, and hashes.
4. **Methods:** tools and versions, settings, commands, and validation steps.
5. **Findings:** numbered observations with citations to artifacts and outputs.
6. **Limitations:** missing data, clock assumptions, tool constraints, and unresolved alternatives.
7. **Appendix:** detailed logs, manifests, and reproducibility material.

Use precise language, define technical terms, and distinguish UTC from local time. If a tool fails or an artifact is unavailable, state that plainly rather than presenting an incomplete result as a negative finding.

## Prepare for independent review

Before release, have a qualified reviewer check the chain of custody, hash references, calculations, citations, and whether each conclusion follows from the cited evidence. Preserve the version reviewed and track corrections. In testimony, answer the question asked, explain the method in plain language, and acknowledge the limits of your expertise and evidence.

The lab uses a synthetic case record. Its report statement is a practice exercise, not a legal conclusion or a substitute for an organization’s reporting and review procedures.
