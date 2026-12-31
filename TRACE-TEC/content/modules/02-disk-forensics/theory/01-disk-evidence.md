## Start with the image, not the conclusion

A disk examination is only as defensible as the copy and the record behind it. Confirm the authority and scope for the examination, identify the source device, document its condition, and use a validated acquisition process. Preserve the original where possible; analyze a verified working copy.

Record the acquisition tool and version, device identifiers, operator, start and end times with timezone, errors, and the resulting hash. A matching cryptographic digest supports that two byte sequences are identical. It does not prove who created the data or whether the source was trustworthy.

> A forensic image may contain sensitive or unrelated information. Limit access and collection to the authorized scope.

## Read the volume layout

Before interpreting files, establish how the image is organized. Older disks may use an MBR partition table; modern systems commonly use GPT with a primary header and a backup near the end of the disk. Record sector size and partition offsets. A partition start offset is essential when a tool expects a volume rather than a whole-disk image.

Tools such as `mmls` can display partition boundaries without mounting the evidence. Validate a reported layout against the image size and acquisition notes. If a partition is encrypted, damaged, or unsupported, document that limitation instead of silently skipping it.

## File-system metadata is evidence, not a complete story

NTFS maintains multiple structures with different purposes:

| Artifact | What it can help establish | Important limitation |
| --- | --- | --- |
| `$MFT` | File names, attributes, record state and timestamps | Metadata can be reused or altered |
| `$UsnJrnl` | A sequence of file-system change records | Records roll over and do not identify a human actor |
| `$LogFile` | Recent file-system transaction activity | It is not a general-purpose user activity log |
| Recycle Bin | Some deleted-file names and metadata | Contents depend on deletion method and retention |

Deleted does not always mean unrecoverable. A file may remain in unallocated clusters until overwritten. File carving searches raw data for known structures when directory metadata is absent, but carved output may lack its original name, path, timestamps, or completeness. Keep the recovery method and confidence separate from the recovered content.

## Build a timeline carefully

Timelines combine events from sources with different clocks, time zones, and semantics. Normalize times to a documented reference such as UTC while preserving the source value. Check daylight-saving changes, clock drift, timestamp precision, and whether a field represents creation, modification, access, or a file-system transaction.

Correlate independent artifacts before inferring a sequence. A timestamp can support “the file-system record reports a deletion at this time”; by itself it cannot establish who performed it, why, or whether the system clock was accurate.

## A reproducible workflow

1. Verify the evidence image hash and preserve the acquisition log.
2. Identify partitions and record offsets before parsing a volume.
3. Examine metadata on a working copy; export relevant records with source references.
4. Recover deleted or carved content only when it answers the case question.
5. Build a focused timeline and state clock assumptions and gaps.
6. Have another examiner reproduce the key commands and compare the results.

For each finding, retain the image hash, tool and version, command or settings, output path, and the artifact that supports the conclusion. The disk lab uses a synthetic image summary; no evidence device or disk is modified.
