import type { LabStep } from "@/lib/types";

export const ADDITIONAL_LAB_STEPS: Record<string, LabStep[]> = {
  "lab-02-disk-timeline": [
    {
      id: "disk-case-brief",
      title: "Define the disk question",
      type: "instruction",
      content:
        "A synthetic workstation image is provided for a policy review. The question is whether `finance_export.csv` was present and later removed. Work from the image copy, preserve its hash, and do not treat a timestamp alone as proof of who acted.",
    },
    {
      id: "disk-partition-command",
      title: "Inspect the partition layout",
      type: "command",
      content:
        "Use the simulated output to identify the partition containing the NTFS volume before examining file-system metadata.",
      command: {
        input: "mmls workstation.E01",
        expected:
          "Slot    Start       End         Description\n00:      0000000000  0000002047  Unallocated\n01:      0000002048  0002099199  NTFS (0x07)\n[ok] Evidence image remains read-only",
      },
    },
    {
      id: "disk-timeline-checkpoint",
      title: "Qualify the timeline finding",
      type: "checkpoint",
      content:
        "A file-system record shows a deletion event at 22:13 UTC. State the strongest conclusion supported by that artifact.",
      checkpoint: {
        question:
          "What can the deletion timestamp establish on its own?",
        answer:
          "the recorded deletion time|a deletion event was recorded at that time|recorded filesystem event|filesystem recorded a deletion",
        hint:
          "Describe what the file-system record says; it does not identify the person or intent.",
      },
    },
    {
      id: "disk-filesystem-diagram",
      title: "Inspect file-system evidence",
      type: "diagram",
      diagram: "filesystem-tree",
      content:
        "Explore the synthetic directory tree and compare file metadata with the recovery view. Treat recovered content and file-system timestamps as separate evidence sources.",
    },
  ],
  "lab-03-memory-triage": [
    {
      id: "memory-case-brief",
      title: "Plan the volatile acquisition",
      type: "instruction",
      content:
        "A running endpoint is under investigation. The memory image and its acquisition log are synthetic training artifacts. Record the capture time and tool version, preserve the original image, and remember that acquiring memory changes some system state.",
    },
    {
      id: "memory-process-command",
      title: "Review the process listing",
      type: "command",
      content:
        "Inspect the simulated process output, then correlate any unusual process with its parent and start time before forming a hypothesis.",
      command: {
        input: "vol -f endpoint.raw windows.pslist",
        expected:
          "PID    PPID   ImageFileName       CreateTime\n4120   880    support-helper.exe  2025-04-12 09:18:04 UTC\n[ok] Symbol table matched; output is from a synthetic memory image",
      },
    },
    {
      id: "memory-correlation-checkpoint",
      title: "Correlate a suspicious region",
      type: "checkpoint",
      content:
        "The same process has a private, writable and executable region with no file backing. This is a reason to investigate further, not a verdict by itself.",
      checkpoint: {
        question:
          "What is the defensible next step when a private RWX region is found?",
        answer:
          "correlate it with process and other evidence|correlate with other evidence|investigate and correlate|preserve and correlate",
        hint:
          "A memory permission pattern is an indicator; corroborate it before making a conclusion.",
      },
    },
    {
      id: "memory-map-diagram",
      title: "Inspect the memory map",
      type: "diagram",
      diagram: "memory-map",
      content:
        "Select the highlighted region in the memory map. Compare its permissions, backing and neighboring regions, and note what additional evidence would strengthen the hypothesis.",
    },
  ],
  "lab-04-network-investigation": [
    {
      id: "network-case-brief",
      title: "Preserve the packet capture",
      type: "instruction",
      content:
        "A synthetic packet capture was exported from an authorized incident-response sensor. Preserve the original PCAP and its hash, record the capture point and time zone, and use a working copy for filtering.",
    },
    {
      id: "network-dns-command",
      title: "Filter DNS events",
      type: "command",
      content:
        "Use the simulated summary to compare repeated DNS requests with surrounding traffic. A regular interval is a lead, not proof of command and control.",
      command: {
        input: 'tshark -r case.pcap -Y "dns" -T fields -e frame.time -e dns.qry.name',
        expected:
          "2025-04-12 09:18:00 UTC  updates.example.test\n2025-04-12 09:19:00 UTC  updates.example.test\n2025-04-12 09:20:00 UTC  updates.example.test\n[ok] Three synthetic queries observed at one-minute intervals",
      },
    },
    {
      id: "network-hypothesis-checkpoint",
      title: "Test the beaconing hypothesis",
      type: "checkpoint",
      content:
        "Repeated requests have a regular interval. Identify what additional context is needed before describing the traffic as malicious.",
      checkpoint: {
        question:
          "What should be correlated before calling repeated DNS traffic malicious?",
        answer:
          "host context and packet contents|host context|endpoint and packet evidence|other host and network evidence",
        hint:
          "A pattern in one sensor needs corroboration from the endpoint and packet context.",
      },
    },
    {
      id: "network-flow-diagram",
      title: "Place the capture in context",
      type: "diagram",
      diagram: "investigation-flow",
      content:
        "Switch to the Network discipline and inspect where packet evidence fits in the investigation. Identify which host artifacts could corroborate the observed DNS pattern.",
    },
  ],
  "lab-05-safe-malware-triage": [
    {
      id: "malware-safe-brief",
      title: "Establish a safe handling boundary",
      type: "instruction",
      content:
        "You have received a synthetic suspicious-file record, not an executable sample. Keep unknown files isolated, never run them on a production or personal system, and document every transfer. This exercise uses only static metadata.",
    },
    {
      id: "malware-hash-command",
      title: "Identify the sample without running it",
      type: "command",
      content:
        "Review the simulated hash and file-identification output. Record these values as identifiers, not as proof that a file is malicious.",
      command: {
        input: "sha256sum sample.bin && file sample.bin",
        expected:
          "9f2d8e16c9b7a410e5d01f3852bbde33a691c804e31f21a5e2c8d6b0f711c42a  sample.bin\nsample.bin: PE32 executable (GUI) Intel 80386, for MS Windows\n[ok] Synthetic metadata only; no sample was executed",
      },
    },
    {
      id: "malware-isolation-checkpoint",
      title: "Choose the next safe step",
      type: "checkpoint",
      content:
        "The file has a PE header and an unknown reputation. Select the next action that preserves safety and evidence integrity.",
      checkpoint: {
        question:
          "Where should any later dynamic analysis of an unknown sample take place?",
        answer:
          "an isolated instrumented sandbox|isolated sandbox|segmented analysis lab|isolated lab",
        hint:
          "Do not execute an unknown sample on a production host or your everyday workstation.",
      },
    },
    {
      id: "malware-flow-diagram",
      title: "Review the safe analysis workflow",
      type: "diagram",
      diagram: "investigation-flow",
      content:
        "Switch to the Malware discipline. Follow the containment and analysis stages, and note where static observations end and dynamic observations begin.",
    },
  ],
  "lab-06-mobile-artifact": [
    {
      id: "mobile-case-brief",
      title: "Preserve the device state",
      type: "instruction",
      content:
        "A synthetic phone is associated with a time-sensitive case. Photograph its condition, record the displayed time and power state, isolate it from networks under your procedure, and document every action before acquisition.",
    },
    {
      id: "mobile-artifact-command",
      title: "Review an extracted app record",
      type: "command",
      content:
        "Inspect the simulated export summary. A logical extraction contains only the data made available by the acquisition method; do not infer that absent records never existed.",
      command: {
        input: "sqlite3 app-export.db 'SELECT timestamp, body FROM messages LIMIT 2;'",
        expected:
          "2025-04-11T21:04:12Z|Can you send the schedule?\n2025-04-11T21:06:40Z|I will review it tomorrow.\n[ok] Synthetic app export; source device was not modified",
      },
    },
    {
      id: "mobile-limitations-checkpoint",
      title: "State the acquisition limitation",
      type: "checkpoint",
      content:
        "The logical export contains two messages. Choose the limitation that belongs in your notes.",
      checkpoint: {
        question:
          "What does a logical extraction not establish about messages missing from the export?",
        answer:
          "that they never existed|they may not have been available to the acquisition|absence does not prove they never existed|the device never contained them",
        hint:
          "State what the extraction includes, and avoid treating missing records as proof of nonexistence.",
      },
    },
    {
      id: "mobile-filesystem-diagram",
      title: "Inspect app data locations",
      type: "diagram",
      diagram: "filesystem-tree",
      content:
        "Explore the tree and distinguish application-private data from shared media. Acquisition access depends on device state, platform protections and the method used.",
    },
  ],
  "lab-07-evidence-report": [
    {
      id: "report-case-brief",
      title: "Frame the reporting question",
      type: "instruction",
      content:
        "A reviewer asks whether an exported file changed after collection. Your report must let another examiner reproduce the comparison. Separate observed facts from interpretation and state any limits.",
    },
    {
      id: "report-hash-command",
      title: "Compare the recorded hashes",
      type: "command",
      content:
        "Review the simulated manifest. Record both hash values, the tool, and the comparison result; matching hashes support integrity for the compared copies, not attribution or intent.",
      command: {
        input: "sha256sum evidence-copy.img",
        expected:
          "017e84d2cdd5c32b0843e0cef332e362b39742184bf6f7f3eebc5ed0589f492e  evidence-copy.img\n[ok] Matches the supplied acquisition manifest",
      },
    },
    {
      id: "report-observation-checkpoint",
      title: "Write an evidence-based statement",
      type: "checkpoint",
      content:
        "Choose the statement that reports an observable fact without assigning an unsupported motive.",
      checkpoint: {
        question:
          "Which statement is an observation rather than an unsupported inference?",
        answer:
          "the two recorded sha-256 hashes match|the hashes match|the recorded hashes are identical|the SHA-256 values match",
        hint:
          "Report the measured comparison; do not attribute a person or motive without supporting evidence.",
      },
    },
    {
      id: "report-workflow-diagram",
      title: "Trace evidence into a report",
      type: "diagram",
      diagram: "investigation-flow",
      content:
        "Review the workflow and identify which acquisition and verification records should be cited in the final report so an independent examiner can reproduce the result.",
    },
  ],
};
