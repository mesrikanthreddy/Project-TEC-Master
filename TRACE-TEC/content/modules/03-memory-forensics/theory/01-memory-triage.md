## Why capture memory

Random access memory can preserve running processes, loaded modules, open network connections, command history, and data that never reached disk. It is volatile: shutdown or a restart usually destroys it. A live acquisition also changes some state, so document the decision, authorization, tool, version, destination, and exact times.

Plan the capture before touching the host. Use a trusted acquisition utility, write to a separate prepared destination, record errors and the image hash, and protect the original capture. Avoid running broad tools that change more state than the question requires.

## Validate before interpreting

Memory analysis depends on operating-system build, architecture, and matching symbols or profiles. Record those assumptions and the tool version. A parser warning, missing symbols, or unsupported build can omit or mislabel structures; do not treat an incomplete result as a clean bill of health.

Start with broad inventories, then narrow to the case question:

| Evidence view | Useful questions |
| --- | --- |
| Process list and tree | Which processes were present, and do parent-child relationships make sense? |
| Loaded modules | What code was mapped, and is its path or signature unexpected? |
| Network connections | Which processes were associated with sockets at capture time? |
| Virtual address descriptors | Which regions were private, mapped, writable, or executable? |
| Handles and command history | What resources or commands may explain observed activity? |

Compare more than one process-listing method when a hidden or terminated process is relevant. Differences are investigative leads, not proof of malicious behavior.

## Interpret memory regions in context

A private region that is writable and executable can be suspicious, especially when it has no backing file. It is not conclusive by itself: JIT engines, debuggers, and legitimate software can create unusual mappings. Record the address range, permissions, owning process, bytes or strings examined, and the method used to extract them. Correlate with process ancestry, loaded modules, network evidence, and disk artifacts.

Memory images can include credentials, personal data, and unrelated communications. Store them encrypted, restrict access, and extract only the material covered by the investigation authority.

## Correlate without overclaiming

A memory capture is a point-in-time view. It may not show earlier activity, data paged out to disk, or connections that closed before acquisition. Match process IDs and timestamps to endpoint logs and packet captures, allowing for clock differences. Preserve the raw image and let another examiner reproduce the parsing steps.

The lab uses synthetic process and memory-map summaries. Its command is simulated and does not read or capture the learner’s device.
