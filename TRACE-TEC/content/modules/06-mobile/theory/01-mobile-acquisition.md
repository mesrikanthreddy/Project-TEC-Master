## Preserve a changing device

Phones continue to change while powered on: messages arrive, applications synchronize, and battery state can force a shutdown. First confirm legal authority and scope. Photograph the device, record its make, model, serial or other identifiers, displayed time, power state, network state, and physical condition.

Network isolation can reduce remote changes, but the method has tradeoffs. A Faraday enclosure may not block every signal, and powering a device down can make encrypted data inaccessible. Follow validated organizational procedures and document each action rather than applying a one-size-fits-all rule.

## Choose the acquisition that answers the question

| Method | Typical coverage | Common limitation |
| --- | --- | --- |
| Logical backup or application export | Data exposed through supported APIs or backup interfaces | May omit deleted, protected, or app-private data |
| File-system acquisition | Accessible files and many application databases | Depends on device state, platform protections, and acquisition support |
| Physical acquisition | A lower-level image where supported | Often unavailable on modern encrypted devices; can require specialized authority and tools |
| Cloud records | Provider-held data within the authorized account and time scope | Not a substitute for device evidence; retention and completeness vary |

Record the exact method, tool and version, device state, errors, time zone, and output hashes. A “successful” extraction means the tool completed its operation; it does not mean every relevant record was available.

## Interpret application artifacts carefully

Many applications store structured records in SQLite databases, sometimes alongside write-ahead logs, shared media, or encrypted blobs. Preserve related files together and use a copy for examination. Schema, app version, synchronization, and retention policies affect what a row means.

An absent message in an export does not prove the device never contained it. It may have been deleted, excluded by the acquisition method, stored in a different account, or unavailable because of encryption. State what was examined and what the method could not recover.

## Keep the work reproducible and private

Maintain chain of custody for the handset, extraction output, and any cloud export. Restrict access: mobile data can contain extensive personal information unrelated to the case. Minimize collection and report only authorized, relevant findings.

The lab uses a synthetic app export and simulated command output; it does not connect to or modify a real phone.
