## Evidence is fragile

Every investigation begins with the same uncomfortable truth: the moment you touch a system, it starts changing. Opening a file updates an access timestamp. Connecting a USB drive writes to the registry. Even powering a machine off clears the memory that might explain what an attacker was doing seconds earlier.

Digital forensics is the discipline of **observing without altering** — and of proving that you did. Before you learn a single tool command, you need the habits that make every later finding trustworthy.

<Callout type="warning" title="The golden rule of acquisition">
Never work directly on original evidence. Every examination happens on a verified copy, and every copy is hashed before and after it is made.
</Callout>

## What digital forensics actually asks

An investigator answers four questions, in order:

1. **What happened?** Reconstruct events from artifacts — files, memory, network traffic, logs.
2. **When did it happen?** Place those events on a timeline that holds up against timezone and clock skew.
3. **How do we know?** Tie every conclusion to a specific artifact, method and tool version.
4. **What should we do next?** Give decision-makers findings they can act on: contain, remediate, disclose or escalate.

Notice that "who did it" is not on that list. Attribution is a legal and investigative determination that sits on top of technical facts. Your job is to make the facts undeniable.

## The order of volatility

Some evidence disappears faster than others. **RFC 3227 — Guidelines for Evidence Collection and Archiving** gives us a practical priority order: collect the most volatile data first.

| Priority | Evidence source | Why it disappears |
| --- | --- | --- |
| 1 | CPU registers, cache | Overwritten by the next instruction or context switch |
| 2 | Routing table, ARP cache, process table, kernel statistics | Updated continuously by the operating system |
| 3 | System memory (RAM) | Lost completely when power is removed |
| 4 | Temporary file systems, swap and page files | Reused or wiped across reboots |
| 5 | Disk (HDD / SSD) | Survives shutdown, but is changed by normal use |
| 6 | Remote logs, monitoring data, archival media | Remains longest, though retention policies can expire it |

<MemoryMap />

The memory map above shows why RAM matters so much. A running process has code, heap data, network buffers and injected regions scattered across its address space. None of that exists on the disk image you take an hour later.

### Capture the easy things first — carefully

Order of volatility does not mean "start unplugging things." On a live system:

- Document what is running, who is logged in, and how the system is connected.
- Capture memory with a trusted, tested acquisition tool, writing to an external target.
- Record the commands you run and the order you run them in. Those notes are evidence too.

## The investigative workflow

Forensics is not a single action; it is a repeatable path from seizure to testimony.

1. **Identify** — What devices, accounts and data sources are relevant? What is the scope?
2. **Preserve** — Secure the scene, isolate devices from networks where appropriate, and start the custody log immediately.
3. **Acquire** — Create a bit-stream image (or memory capture) using validated tools and a write blocker.
4. **Verify** — Hash the source and the image. Matching digests prove the copy is faithful.
5. **Analyze** — Work only on copies. Record tools, versions, commands and observations as you go.
6. **Report** — Explain what the evidence shows, what it does not show, and how another examiner can reproduce your work.

In the lab you are about to run, you will execute steps 2 through 4 on a seized USB drive. Then you will place that acquisition inside the larger workflow.

## Acquisition: bit-stream copies and hashes

A **bit-stream image** copies every addressable sector, including deleted files, slack space and unallocated areas. A logical copy — dragging files in a file manager — is not the same thing and should be labeled clearly as such.

Acquisition usually follows this pattern:

```bash
# Acquire a bit-stream copy through a write-blocked device
sudo dcfldd if=/dev/sdb of=/cases/TEC 042/evidence-usb-01.img \
  hash=sha256 hashwindow=0 hashlog=/cases/TEC 042/acquisition.log

# Recompute the digest from the image and compare it with the manifest
sha256sum /cases/TEC 042/evidence-usb-01.img
```

The output is a 64-character digest:

```text
017e84d2cdd5c32b0843e0cef332e362b39742184bf6f7f3eebc5ed0589f492e  evidence-usb-01.img
```

A **cryptographic hash** is a one-way fingerprint. Change one bit in the image and the digest changes completely. When the digest of the source matches the digest of the image, and that digest matches when you re-verify it later, you have strong evidence of **integrity** — the bits were not altered in acquisition or storage.

<Callout type="info" title="What a matching hash does not prove">
A hash proves the copy matches what you hashed. It does not prove the original was authentic, who created its contents, or when the events on it occurred. Integrity is one link in the chain, not the whole case.
</Callout>

## Chain of custody

**Chain of custody** is the documented history of evidence from the moment it was seized to the moment it is presented. It answers: who had it, where was it, what was done to it, and who witnessed the transfer?

A defensible custody record includes:

- A unique evidence identifier and a description of the item, including serial numbers and condition.
- Date, time and timezone for every transfer, plus the name and signature of the person releasing and receiving it.
- The purpose of each transfer — acquisition, analysis, storage, return.
- Hashes of every image created, with the tool and version used.
- Storage conditions: locked evidence room, access log, tamper-evident bag number.

If there is a gap in the record, the opposing expert will find it. Good habits start on day one: write it down as it happens, not from memory afterward.

## What good looks like

An examiner who has never seen this case should be able to pick up your notes and reproduce your results. That means:

- **Contemporaneous notes** — written at the time, in a dated notebook or signed digital log.
- **Hashes everywhere** — source, image and verification runs, recorded together.
- **Minimal interaction** — read-only mounts, write blockers and copies of copies.
- **Clear language** — "the $MFT recorded a deletion at 22:13 UTC" instead of "the suspect deleted the file."

<Callout type="tip" title="Your first lab">
In **First Acquisition**, you will cable a seized USB drive through a write blocker, verify the SHA-256 hash of its image, prove the evidence is intact, and see how the acquisition fits into the full investigation flow.
</Callout>

## Key takeaways

- Collect the most volatile evidence first; RAM disappears when power does.
- Work only on verified copies acquired through a write blocker.
- Matching SHA-256 hashes establish integrity between source, image and verification.
- Chain of custody is a contemporaneous record — gaps cannot be reconstructed later.
- Every conclusion must trace back to a specific artifact, method and tool.
