import type {
  CourseModule,
  LabStep,
  LabSummary,
  LessonSummary,
  ModuleMeta,
  Quiz,
} from "../types";
import { ADDITIONAL_LAB_STEPS } from "./lab-content";

/* ────────────────────────────────────────────────────────────────────────────
 * Stable identifiers
 * Shared by the data layer, API routes and client stores.
 * ──────────────────────────────────────────────────────────────────────────── */

export const FOUNDATIONS_SLUG = "foundations";
export const INTRO_LESSON_ID = "lesson-01-intro";
export const INTRO_LESSON_SLUG = "intro";
export const FIRST_LAB_ID = "lab-01-first-acquisition";
export const FIRST_LAB_SLUG = "first-acquisition";
export const LAB_01_ARTIFACT_URL = "/artifacts/evidence-usb-01.img";

/* ────────────────────────────────────────────────────────────────────────────
 * Modules
 * ──────────────────────────────────────────────────────────────────────────── */

export const MODULES_CATALOG: ModuleMeta[] = [
  {
    id: "mod-01-foundations",
    slug: "foundations",
    number: "01",
    title: "Foundations of Digital Forensics",
    shortTitle: "Foundations",
    order: 1,
    description:
      "Learn how investigators think before they touch a tool: evidence integrity, the order of volatility, sound acquisition, and a chain of custody that survives scrutiny.",
    summary:
      "The forensic mindset, evidence handling, order of volatility, and chain of custody.",
    status: "available",
    level: "Foundational",
    duration: "45 min",
    accent: "cyan",
    icon: "compass",
    objectives: [
      "Explain why digital evidence is fragile and how the order of volatility drives collection order.",
      "Acquire a bit-stream image through a write blocker and verify it with SHA-256.",
      "Document every custody transfer so another examiner can reproduce your work.",
      "Place acquisition, analysis and reporting in a defensible investigative workflow.",
    ],
    tools: ["RFC 3227", "dcfldd", "sha256sum", "Tableau write blocker"],
    topics: [
      "Forensic readiness",
      "Order of volatility",
      "Bit-stream imaging",
      "Hashing & integrity",
      "Chain of custody",
    ],
  },
  {
    id: "mod-02-disk-forensics",
    slug: "disk-forensics",
    number: "02",
    title: "Disk & File System Forensics",
    shortTitle: "Disk Forensics",
    order: 2,
    description:
      "Read the story a drive leaves behind — from partition tables and NTFS metadata to deleted-file recovery, carving, and second-by-second timelines.",
    summary:
      "File systems, deleted data, carving, and timeline reconstruction from disk images.",
    status: "available",
    level: "Core",
    duration: "60 min",
    accent: "blue",
    icon: "hard-drive",
    objectives: [
      "Parse MBR and GPT layouts and explain what each partition entry controls.",
      "Follow NTFS metadata — $MFT, $LogFile, $UsnJrnl — to reconstruct file activity.",
      "Recover deleted files with metadata-aware tools and carve remaining data by signature.",
      "Build a focused timeline that answers a specific investigative question.",
    ],
    tools: ["Autopsy", "The Sleuth Kit", "FTK Imager", "fls / icat"],
    topics: [
      "Partition tables",
      "NTFS metadata",
      "Deleted file recovery",
      "File carving",
      "Timeline analysis",
    ],
  },
  {
    id: "mod-03-memory-forensics",
    slug: "memory-forensics",
    number: "03",
    title: "Memory Forensics",
    shortTitle: "Memory Forensics",
    order: 3,
    description:
      "Volatile memory holds what the disk never sees: running processes, injected code, open sockets and credentials. Learn to capture it cleanly and read it with confidence.",
    summary:
      "Capture and interrogate RAM for processes, injected code, and network artifacts.",
    status: "available",
    level: "Core",
    duration: "55 min",
    accent: "violet",
    icon: "memory-stick",
    objectives: [
      "Capture volatile memory with the smallest possible footprint.",
      "Enumerate processes and explain what each column in a process listing proves.",
      "Inspect VAD trees and spot private RWX regions that suggest code injection.",
      "Correlate memory-resident network connections with disk and PCAP evidence.",
    ],
    tools: ["Volatility 3", "WinPmem", "LiME", "MemProcFS"],
    topics: [
      "Volatile acquisition",
      "Process enumeration",
      "VAD trees",
      "Injection detection",
      "Memory-resident sockets",
    ],
  },
  {
    id: "mod-04-network-forensics",
    slug: "network-forensics",
    number: "04",
    title: "Network Forensics",
    shortTitle: "Network Forensics",
    order: 4,
    description:
      "Follow packets across the wire. Reconstruct sessions, extract transferred objects, and recognize the quiet rhythm of beaconing before data leaves the building.",
    summary:
      "PCAP analysis, session reconstruction, beacon detection, and exfiltration hunting.",
    status: "available",
    level: "Core",
    duration: "50 min",
    accent: "emerald",
    icon: "network",
    objectives: [
      "Explain what a PCAP captures at each layer of the network stack.",
      "Filter and follow streams to rebuild a conversation or recover a transferred file.",
      "Distinguish command-and-control beaconing from ordinary background traffic.",
      "Pivot from network indicators to host-based evidence.",
    ],
    tools: ["Wireshark", "tshark", "Zeek", "tcpdump"],
    topics: [
      "Packet capture",
      "Protocol analysis",
      "Stream reconstruction",
      "Beacon detection",
      "Exfiltration hunting",
    ],
  },
  {
    id: "mod-05-malware",
    slug: "malware",
    number: "05",
    title: "Malware Analysis",
    shortTitle: "Malware Analysis",
    order: 5,
    description:
      "Handle suspicious code safely. Triage a sample, read its static clues, detonate it in an isolated lab, and turn observed behavior into durable detections.",
    summary:
      "Safe triage, static and dynamic analysis, behavioral indicators, and IOC extraction.",
    status: "available",
    level: "Advanced",
    duration: "70 min",
    accent: "rose",
    icon: "bug",
    objectives: [
      "Hash, store and handle a sample without risking the analysis host or the evidence.",
      "Extract strings, imports and metadata to form hypotheses before execution.",
      "Design an isolated detonation lab and capture process, file and network behavior.",
      "Write YARA-style indicators that survive trivial attacker changes.",
    ],
    tools: ["Ghidra", "x64dbg", "capa", "YARA", "Any.Run"],
    topics: [
      "Safe triage",
      "Static analysis",
      "Dynamic analysis",
      "Behavioral indicators",
      "IOC extraction",
    ],
  },
  {
    id: "mod-06-mobile",
    slug: "mobile",
    number: "06",
    title: "Mobile Forensics",
    shortTitle: "Mobile Forensics",
    order: 6,
    description:
      "Phones are sensors that remember everything. Learn to isolate a device, choose the right acquisition, and locate the app artifacts that answer the case.",
    summary:
      "Device isolation, Android and iOS acquisitions, and app artifact analysis.",
    status: "available",
    level: "Core",
    duration: "50 min",
    accent: "amber",
    icon: "smartphone",
    objectives: [
      "Isolate a mobile device from networks and record its state before acquisition.",
      "Compare logical, file-system and physical acquisitions and choose the right one.",
      "Locate chat, location, call and browser artifacts in common app data stores.",
      "Handle passcodes, cloud backups and encryption without contaminating evidence.",
    ],
    tools: ["Android Debug Bridge", "libimobiledevice", "MobSF", "SQLite"],
    topics: [
      "Device isolation",
      "Acquisition types",
      "Android app data",
      "iOS backups",
      "Location & chat artifacts",
    ],
  },
  {
    id: "mod-07-reporting",
    slug: "reporting",
    number: "07",
    title: "Reporting & Expert Testimony",
    shortTitle: "Reporting",
    order: 7,
    description:
      "An investigation is only as strong as the record that explains it. Turn technical artifacts into clear findings, defensible conclusions, and testimony that holds up under cross-examination.",
    summary:
      "Rigorous notes, clear findings, executive summaries, and expert testimony.",
    status: "available",
    level: "Capstone",
    duration: "35 min",
    accent: "slate",
    icon: "file-text",
    objectives: [
      "Keep contemporaneous notes that link every conclusion to an artifact and a method.",
      "Write findings with precise language that separates observation from inference.",
      "Summarize impact and recommended actions for non-technical decision-makers.",
      "Prepare for direct examination and cross-examination with reproducible evidence.",
    ],
    tools: ["Markdown notebooks", "Timeline charts", "Hash manifests", "Peer review"],
    topics: [
      "Contemporaneous notes",
      "Findings & attestation",
      "Executive summaries",
      "Peer review",
      "Testimony",
    ],
  },
];

/* ────────────────────────────────────────────────────────────────────────────
 * Lessons and labs available to every public learner.
 * ──────────────────────────────────────────────────────────────────────────── */

export const CATALOG_LESSONS: LessonSummary[] = [
  {
    id: "lesson-02-disk",
    moduleId: "mod-02-disk-forensics",
    moduleSlug: "disk-forensics",
    slug: "disk-evidence",
    title: "Disk Images, File Systems & Timelines",
    order: 1,
    summary:
      "Read partition layouts and file-system metadata, recover deleted evidence carefully, and build a timeline with explicit limitations.",
    estimatedMinutes: 18,
  },
  {
    id: "lesson-03-memory",
    moduleId: "mod-03-memory-forensics",
    moduleSlug: "memory-forensics",
    slug: "memory-triage",
    title: "Capturing and Interpreting Volatile Memory",
    order: 1,
    summary:
      "Plan a memory acquisition, validate the image, and correlate process, memory-region and network evidence.",
    estimatedMinutes: 18,
  },
  {
    id: "lesson-04-network",
    moduleId: "mod-04-network-forensics",
    moduleSlug: "network-forensics",
    slug: "network-evidence",
    title: "Interpreting Network Evidence",
    order: 1,
    summary:
      "Preserve packet captures, reconstruct conversations, and distinguish a suspicious pattern from a proven conclusion.",
    estimatedMinutes: 17,
  },
  {
    id: "lesson-05-malware",
    moduleId: "mod-05-malware",
    moduleSlug: "malware",
    slug: "safe-triage",
    title: "Safe Malware Triage and Behavioral Evidence",
    order: 1,
    summary:
      "Establish a safe handling boundary, record sample identity, and separate static observations from execution behavior.",
    estimatedMinutes: 20,
  },
  {
    id: "lesson-06-mobile",
    moduleId: "mod-06-mobile",
    moduleSlug: "mobile",
    slug: "mobile-acquisition",
    title: "Mobile Evidence and Acquisition Choices",
    order: 1,
    summary:
      "Preserve device state, select a proportionate acquisition, and account for encryption and app-specific storage.",
    estimatedMinutes: 17,
  },
  {
    id: "lesson-07-reporting",
    moduleId: "mod-07-reporting",
    moduleSlug: "reporting",
    slug: "defensible-reporting",
    title: "Defensible Forensic Reporting",
    order: 1,
    summary:
      "Turn reproducible observations into clear findings, qualified conclusions and a report an independent reviewer can follow.",
    estimatedMinutes: 16,
  },
  {
    id: INTRO_LESSON_ID,
    moduleId: "mod-01-foundations",
    moduleSlug: FOUNDATIONS_SLUG,
    slug: INTRO_LESSON_SLUG,
    title: "The Forensic Mindset & Order of Volatility",
    order: 1,
    summary:
      "Why evidence is fragile, what the order of volatility demands, and how acquisition, hashing and custody fit together.",
    estimatedMinutes: 12,
  },
];

export const LESSON_CONTENT_PATHS: Record<string, string> = {
  [INTRO_LESSON_ID]: "modules/01-foundations/theory/01-intro.md",
  "lesson-02-disk": "modules/02-disk-forensics/theory/01-disk-evidence.md",
  "lesson-03-memory": "modules/03-memory-forensics/theory/01-memory-triage.md",
  "lesson-04-network": "modules/04-network-forensics/theory/01-network-evidence.md",
  "lesson-05-malware": "modules/05-malware/theory/01-safe-triage.md",
  "lesson-06-mobile": "modules/06-mobile/theory/01-mobile-acquisition.md",
  "lesson-07-reporting": "modules/07-reporting/theory/01-defensible-reporting.md",
};

export const CATALOG_LABS: LabSummary[] = [
  {
    id: "lab-02-disk-timeline",
    moduleId: "mod-02-disk-forensics",
    moduleSlug: "disk-forensics",
    slug: "disk-timeline",
    title: "Reconstruct a Disk Timeline",
    order: 1,
    summary:
      "Inspect a synthetic disk image, correlate file-system events, and record a cautious timeline finding.",
    estimatedMinutes: 20,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: "lab-03-memory-triage",
    moduleId: "mod-03-memory-forensics",
    moduleSlug: "memory-forensics",
    slug: "memory-triage",
    title: "Triage a Memory Snapshot",
    order: 1,
    summary:
      "Validate a synthetic memory image and correlate a process, a suspicious region and a network connection.",
    estimatedMinutes: 20,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: "lab-04-network-investigation",
    moduleId: "mod-04-network-forensics",
    moduleSlug: "network-forensics",
    slug: "network-investigation",
    title: "Reconstruct a DNS Investigation",
    order: 1,
    summary:
      "Review a synthetic packet-capture summary, test a beaconing hypothesis and preserve the limits of the evidence.",
    estimatedMinutes: 18,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: "lab-05-safe-malware-triage",
    moduleId: "mod-05-malware",
    moduleSlug: "malware",
    slug: "safe-malware-triage",
    title: "Triage a Suspicious Sample Safely",
    order: 1,
    summary:
      "Identify a synthetic sample, choose safe static checks, and plan isolated analysis without executing it.",
    estimatedMinutes: 22,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: "lab-06-mobile-artifact",
    moduleId: "mod-06-mobile",
    moduleSlug: "mobile",
    slug: "mobile-artifact",
    title: "Preserve a Mobile App Artifact",
    order: 1,
    summary:
      "Choose a defensible acquisition for a synthetic phone scenario and document the limits of the extracted artifact.",
    estimatedMinutes: 18,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: "lab-07-evidence-report",
    moduleId: "mod-07-reporting",
    moduleSlug: "reporting",
    slug: "evidence-report",
    title: "Build a Reproducible Finding",
    order: 1,
    summary:
      "Separate a recorded observation from inference and assemble the minimum details needed for independent review.",
    estimatedMinutes: 18,
    difficulty: "Guided",
    stepCount: 4,
  },
  {
    id: FIRST_LAB_ID,
    moduleId: "mod-01-foundations",
    moduleSlug: FOUNDATIONS_SLUG,
    slug: FIRST_LAB_SLUG,
    title: "First Acquisition: Preserve the USB Evidence",
    order: 1,
    artifactUrl: LAB_01_ARTIFACT_URL,
    summary:
      "Walk a seized USB drive through a write blocker, verify its SHA-256 hash, and prove the evidence is intact.",
    estimatedMinutes: 20,
    difficulty: "Guided",
    stepCount: 5,
  },
];

export const FIRST_LAB_STEPS: LabStep[] = [
  {
    id: "secure-scene",
    title: "Secure and document the scene",
    type: "instruction",
    content:
      "A USB drive was seized from a finance workstation after an alert fired at 02:13 UTC. Before you touch the device, your job is to preserve it.\n\n- Photograph the drive, record the serial number `USB-042-9F2A`, and log who had custody.\n- Connect the drive through a hardware write blocker — never directly to your workstation.\n- Use a known-good analysis machine and work from a forensically wiped target drive.\n\n**Rule of thumb:** if a step could change a single bit on the source device, it does not happen in the acquisition room.",
  },
  {
    id: "inspect-write-blocker",
    title: "Inspect the write-blocker setup",
    type: "screenshot",
    content:
      "The drive is cabled through a Tableau T8u write blocker. Check the diagram below: the evidence drive connects to the blocked port (bottom), while the analysis workstation sees only the read-only port (top). Confirm the write-block LED is green and no writes can reach `USB-042-9F2A`.",
    screenshot: "/artifacts/lab-01-write-blocker.svg",
  },
  {
    id: "verify-image-hash",
    title: "Verify the acquired image",
    type: "command",
    content:
      "A bit-stream image has already been captured to `evidence-usb-01.img`. Run the command below to compute its SHA-256 digest, then compare the result with the reference manifest in `chain-of-custody.txt`.",
    command: {
      input: "sha256sum evidence-usb-01.img",
      expected:
        "017e84d2cdd5c32b0843e0cef332e362b39742184bf6f7f3eebc5ed0589f492e  evidence-usb-01.img\n[ok] Digest matches chain-of-custody.txt (reference manifest)\n[ok] Imaging log sealed — case TEC 042",
    },
  },
  {
    id: "integrity-checkpoint",
    title: "Prove the evidence is intact",
    type: "checkpoint",
    content:
      "The computed digest and the reference digest are identical. Before you seal the acquisition log, make sure you can explain what that proves — and what it does not.",
    checkpoint: {
      question:
        "The SHA-256 digest matches the reference manifest. Which property of the evidence does that confirm?",
      answer:
        "integrity|evidence integrity|data integrity|intact|evidence is intact|it proves integrity",
      hint: 'It starts with "I" — it proves the bits were not altered after acquisition.',
    },
  },
  {
    id: "investigation-flow-diagram",
    title: "Place acquisition in the investigation flow",
    type: "diagram",
    diagram: "investigation-flow",
    content:
      "You have completed the first phases of the workflow. Select each node in the diagram to see how the evidence you preserved moves through the rest of the investigation, then switch between the disk, memory, network and malware views to compare disciplines.",
  },
];

/* ────────────────────────────────────────────────────────────────────────────
 * Quizzes — static, one readiness check per module
 * ──────────────────────────────────────────────────────────────────────────── */

const QUIZZES: Record<string, Quiz> = {
  foundations: {
    id: "quiz-foundations",
    slug: "foundations-check",
    moduleSlug: "foundations",
    title: "Foundations Readiness Check",
    description:
      "Five questions on volatility, write blocking, hashing and chain of custody.",
    passingScore: 70,
    questions: [
      {
        id: "f-q1",
        prompt: "Which evidence source sits at the top of the order of volatility?",
        options: [
          "A forensic image of the hard drive",
          "CPU registers and cache",
          "A printed incident ticket",
          "A nightly database backup",
        ],
        answerIndex: 1,
        explanation:
          "CPU registers and cache change fastest and vanish first. Capture the most volatile evidence before anything else.",
      },
      {
        id: "f-q2",
        prompt: "What is the primary purpose of a write blocker?",
        options: [
          "Speed up the imaging process",
          "Prevent any write from reaching the source device",
          "Encrypt the acquired image",
          "Compress the image for transport",
        ],
        answerIndex: 1,
        explanation:
          "A write blocker sits between the source and the workstation and blocks write commands, so the original device is not altered.",
      },
      {
        id: "f-q3",
        prompt:
          "You hash a USB drive before imaging and hash the image afterward. The SHA-256 values match. What does this establish?",
        options: [
          "The suspect owns the drive",
          "The image is a bit-for-bit match of the source",
          "The drive contains no malware",
          "The file timestamps are trustworthy",
        ],
        answerIndex: 1,
        explanation:
          "Matching before-and-after hashes establish integrity: the copy contains the same bits as the original. They say nothing about who owned it or whether it was compromised.",
      },
      {
        id: "f-q4",
        prompt: "Which item belongs in a chain-of-custody record?",
        options: [
          "Only the final report",
          "Every transfer: who handled the evidence, when, and why",
          "The analyst's personal opinions about the suspect",
          "The hash of the final report only",
        ],
        answerIndex: 1,
        explanation:
          "Chain of custody is a complete, contemporaneous log of every person who handled the evidence and every transfer of control.",
      },
      {
        id: "f-q5",
        prompt:
          "You arrive at a running workstation that may hold volatile evidence. What should you do first?",
        options: [
          "Shut it down immediately to preserve the disk",
          "Document the scene and capture volatile data in order of volatility",
          "Run a full antivirus scan",
          "Copy the user's documents to a USB drive",
        ],
        answerIndex: 1,
        explanation:
          "Shutting down destroys memory-resident evidence. Document first, then capture volatile data from most to least volatile.",
      },
    ],
  },
  "disk-forensics": {
    id: "quiz-disk-forensics",
    slug: "disk-check",
    moduleSlug: "disk-forensics",
    title: "Disk Forensics Readiness Check",
    description:
      "Check your instincts on partition tables, NTFS metadata, carving and timelines before the disk labs open.",
    passingScore: 70,
    questions: [
      {
        id: "d-q1",
        prompt: "On a modern UEFI system, which structure usually stores the partition table?",
        options: [
          "The MBR boot code",
          "The GPT header and partition entry array",
          "The NTFS $MFT",
          "The FAT32 root directory",
        ],
        answerIndex: 1,
        explanation:
          "UEFI systems use GPT, which stores a primary header and partition entry array at the start of the disk and a backup copy at the end.",
      },
      {
        id: "d-q2",
        prompt: "What does file carving recover?",
        options: [
          "Only encrypted volumes",
          "Files reconstructed from raw data using headers, footers and structure",
          "Deleted registry keys",
          "Network packets from a PCAP",
        ],
        answerIndex: 1,
        explanation:
          "Carving ignores file system metadata and scans raw bytes for known file signatures and structures.",
      },
      {
        id: "d-q3",
        prompt: "Which NTFS metadata file records an entry for every file and directory on a volume?",
        options: ["$LogFile", "$MFT", "$Bitmap", "$Volume"],
        answerIndex: 1,
        explanation:
          "The Master File Table ($MFT) holds a record for each file and directory, including timestamps, attributes and data runs.",
      },
      {
        id: "d-q4",
        prompt: "Why is a timeline useful during disk analysis?",
        options: [
          "It replaces the need to hash evidence",
          "It orders file system events so activity around an incident becomes visible",
          "It automatically decrypts BitLocker volumes",
          "It proves who typed a password",
        ],
        answerIndex: 1,
        explanation:
          "A timeline correlates timestamps across sources, making it easier to see what happened before, during and after an event.",
      },
    ],
  },
  "memory-forensics": {
    id: "quiz-memory-forensics",
    slug: "memory-check",
    moduleSlug: "memory-forensics",
    title: "Memory Forensics Readiness Check",
    description:
      "Test your grasp of volatile acquisition, process listings and suspicious memory regions before the RAM labs.",
    passingScore: 70,
    questions: [
      {
        id: "m-q1",
        prompt: "Why should RAM be captured before shutting a system down?",
        options: [
          "RAM is slower to read after a reboot",
          "Volatile evidence such as running processes and network connections disappears on shutdown",
          "Shutting down corrupts the hard drive",
          "RAM contains the only copy of the file system",
        ],
        answerIndex: 1,
        explanation:
          "Shutting down clears memory. Running processes, open sockets, loaded drivers and injected code are lost with it.",
      },
      {
        id: "m-q2",
        prompt: "In Volatility 3, which plugin lists active processes?",
        options: ["windows.malfind", "windows.pslist", "windows.netscan", "windows.hashdump"],
        answerIndex: 1,
        explanation:
          "windows.pslist walks the process list and shows active processes. windows.malfind hunts for suspicious memory, netscan shows sockets, and hashdump extracts password hashes.",
      },
      {
        id: "m-q3",
        prompt: "What does a process's VAD tree describe?",
        options: [
          "Its network sockets only",
          "The memory regions mapped into its address space",
          "The registry keys it opened",
          "Its disk quota",
        ],
        answerIndex: 1,
        explanation:
          "Virtual Address Descriptors describe each mapped region: its address range, protection, type and any backing file.",
      },
      {
        id: "m-q4",
        prompt:
          "A process has a private memory region marked RWX with no backing file on disk. What should an analyst suspect?",
        options: [
          "A normal document",
          "Injected or shellcode-like code",
          "A printer driver",
          "A scheduled backup job",
        ],
        answerIndex: 1,
        explanation:
          "Private, writable and executable memory with no file backing is unusual and a classic indicator of code injection.",
      },
    ],
  },
  "network-forensics": {
    id: "quiz-network-forensics",
    slug: "network-check",
    moduleSlug: "network-forensics",
    title: "Network Forensics Readiness Check",
    description:
      "Warm up on PCAP basics, session reconstruction and the tell-tale rhythm of beaconing.",
    passingScore: 70,
    questions: [
      {
        id: "n-q1",
        prompt: "What does a PCAP file contain?",
        options: [
          "Only DNS queries",
          "Captured network packets with link-layer through application data",
          "Windows event logs",
          "A disk image",
        ],
        answerIndex: 1,
        explanation:
          "PCAP is a packet capture format: each record includes a timestamp, packet metadata and the packet bytes.",
      },
      {
        id: "n-q2",
        prompt: "Which tool is a command-line packet analyzer built on the same engine as Wireshark?",
        options: ["nmap", "tshark", "Autopsy", "Volatility"],
        answerIndex: 1,
        explanation:
          "tshark is Wireshark's command-line interface and shares its dissectors. tcpdump is a separate packet capture tool.",
      },
      {
        id: "n-q3",
        prompt:
          "A workstation sends a 400-byte DNS query to the same unusual domain every 60 seconds. What pattern does this most resemble?",
        options: [
          "A normal software update",
          "Command-and-control beaconing",
          "Disk defragmentation",
          "Printer discovery",
        ],
        answerIndex: 1,
        explanation:
          "Small, regular connections to the same domain are a classic beacon pattern used by implants to check in with command-and-control.",
      },
      {
        id: "n-q4",
        prompt: "Why is full packet capture often more valuable than NetFlow records alone?",
        options: [
          "It is always smaller",
          "It includes payloads that can rebuild sessions and recover transferred files",
          "It never expires",
          "It hides source IP addresses",
        ],
        answerIndex: 1,
        explanation:
          "Flow records summarize who talked to whom and when. Full packets carry the content needed to reconstruct sessions and extract objects.",
      },
    ],
  },
  malware: {
    id: "quiz-malware",
    slug: "malware-check",
    moduleSlug: "malware",
    title: "Malware Analysis Readiness Check",
    description:
      "A safety-first check on hashing, static versus dynamic analysis, YARA and isolated detonation.",
    passingScore: 70,
    questions: [
      {
        id: "ma-q1",
        prompt: "Why should you hash a malware sample before analyzing it?",
        options: [
          "To make it run faster",
          "To identify and track the exact sample without executing it",
          "To remove its digital signature",
          "To decrypt its configuration",
        ],
        answerIndex: 1,
        explanation:
          "A cryptographic hash is a stable identifier for the sample. Sharing hashes lets others confirm they are looking at the same bytes without handling the malware.",
      },
      {
        id: "ma-q2",
        prompt: "What is the difference between static and dynamic analysis?",
        options: [
          "Static runs the sample; dynamic only reads it",
          "Static inspects the sample without running it; dynamic observes it executing",
          "They are the same thing",
          "Static only applies to documents",
        ],
        answerIndex: 1,
        explanation:
          "Static analysis examines bytes, strings, imports and code. Dynamic analysis executes the sample in a controlled environment and records behavior.",
      },
      {
        id: "ma-q3",
        prompt: "What is a YARA rule used for?",
        options: [
          "Imaging disks",
          "Describing patterns that identify malware families or behaviors",
          "Encrypting network traffic",
          "Building file system timelines",
        ],
        answerIndex: 1,
        explanation:
          "YARA rules combine strings, byte patterns and conditions to classify files and memory regions.",
      },
      {
        id: "ma-q4",
        prompt: "Which environment is appropriate for detonating an unknown sample?",
        options: [
          "A production domain controller",
          "An isolated, instrumented sandbox with no route to production",
          "The analyst's daily laptop",
          "A public cloud storage bucket",
        ],
        answerIndex: 1,
        explanation:
          "Detonation belongs in a segmented, monitored lab that cannot reach production systems or the open internet unrestricted.",
      },
    ],
  },
  mobile: {
    id: "quiz-mobile",
    slug: "mobile-check",
    moduleSlug: "mobile",
    title: "Mobile Forensics Readiness Check",
    description:
      "Isolation, acquisition limits and the app data stores that matter most on a phone.",
    passingScore: 70,
    questions: [
      {
        id: "mo-q1",
        prompt: "Why is a Faraday bag used during mobile device seizure?",
        options: [
          "To charge the device",
          "To block radio signals so the device cannot be wiped or remotely altered",
          "To speed up acquisition",
          "To unlock the device",
        ],
        answerIndex: 1,
        explanation:
          "Network isolation prevents remote wipe commands, new messages and sync traffic from changing the device state.",
      },
      {
        id: "mo-q2",
        prompt: "Which Android setting usually must be enabled to allow a logical backup over USB?",
        options: ["USB debugging", "Bluetooth tethering", "NFC", "Animator duration scale"],
        answerIndex: 0,
        explanation:
          "USB debugging enables the Android Debug Bridge (ADB), which is commonly used for logical acquisitions and backups.",
      },
      {
        id: "mo-q3",
        prompt: "Where do many messaging apps store local chat history on Android?",
        options: [
          "Only on the SIM card",
          "Inside the app's private data directory, often in SQLite databases",
          "In the device bootloader",
          "On the carrier's voicemail server",
        ],
        answerIndex: 1,
        explanation:
          "Most apps keep messages, contacts and media in their private data directory, frequently in SQLite databases and associated files.",
      },
      {
        id: "mo-q4",
        prompt: "What is an important limitation of a logical acquisition compared with a physical one?",
        options: [
          "It captures more deleted data",
          "It only includes data exposed through the device's APIs and may miss deleted or unallocated data",
          "It cannot be hashed",
          "It requires no documentation",
        ],
        answerIndex: 1,
        explanation:
          "Logical acquisitions rely on what the device or backup API exposes. Deleted data and unallocated space usually require deeper acquisition methods.",
      },
    ],
  },
  reporting: {
    id: "quiz-reporting",
    slug: "reporting-check",
    moduleSlug: "reporting",
    title: "Reporting & Testimony Readiness Check",
    description:
      "Practice separating observation from inference and writing findings that survive review.",
    passingScore: 70,
    questions: [
      {
        id: "r-q1",
        prompt: "Who is the primary audience for the executive summary of a forensic report?",
        options: [
          "Only other forensic analysts",
          "Decision-makers who need the findings, impact and recommended actions",
          "The suspect's legal team",
          "Software vendors",
        ],
        answerIndex: 1,
        explanation:
          "The executive summary translates the technical investigation for decision-makers without requiring them to parse artifacts.",
      },
      {
        id: "r-q2",
        prompt: "Which detail makes an analysis finding reproducible by another examiner?",
        options: [
          "A vague conclusion without dates",
          "Exact tool versions, commands, hashes and the artifacts cited",
          "A screenshot with no source",
          "The analyst's confidence level only",
        ],
        answerIndex: 1,
        explanation:
          "Reproducibility comes from recording what was examined, how, with which tools, and which artifact supports each conclusion.",
      },
      {
        id: "r-q3",
        prompt: "What must a chain-of-custody record show?",
        options: [
          "Only the final hash",
          "Every custody transfer, including who handled the evidence, when and why",
          "The suspect's statement",
          "The length of the report",
        ],
        answerIndex: 1,
        explanation:
          "A complete chain of custody documents every transfer and every person who had control of the evidence.",
      },
      {
        id: "r-q4",
        prompt: "Which statement is appropriate in a forensic report?",
        options: [
          "The suspect deleted the file because they were guilty.",
          "At 22:13 UTC, $MFT entry 4821 recorded the deletion of finance_export.csv.",
          "I am certain the attacker used PowerShell.",
          "The malware was definitely nation-state operated.",
        ],
        answerIndex: 1,
        explanation:
          "Good findings state what an artifact shows, with specifics. Conclusions about intent or attribution belong only where evidence directly supports them.",
      },
    ],
  },
};

/* ────────────────────────────────────────────────────────────────────────────
 * Helpers
 * ──────────────────────────────────────────────────────────────────────────── */

export function getQuizForModule(moduleSlug: string): Quiz | undefined {
  return QUIZZES[moduleSlug];
}

export function findCatalogQuiz(
  moduleIdOrSlug: string,
  quizIdOrSlug: string,
): { meta: ModuleMeta; quiz: Quiz } | null {
  const meta = MODULES_CATALOG.find(
    (module) => module.id === moduleIdOrSlug || module.slug === moduleIdOrSlug,
  );
  if (!meta) return null;
  const quiz = QUIZZES[meta.slug];
  if (!quiz) return null;
  if (quiz.id !== quizIdOrSlug && quiz.slug !== quizIdOrSlug) return null;
  return { meta, quiz };
}

export function findCatalogModuleMeta(
  moduleIdOrSlug: string,
): ModuleMeta | undefined {
  return MODULES_CATALOG.find(
    (module) => module.id === moduleIdOrSlug || module.slug === moduleIdOrSlug,
  );
}

/**
 * Builds a complete module from bundled catalog data.
 */
export function getCatalogCourseModule(
  moduleIdOrSlug: string,
): CourseModule | null {
  const meta = findCatalogModuleMeta(moduleIdOrSlug);
  if (!meta) return null;
  const quiz = QUIZZES[meta.slug];
  if (!quiz) return null;

  return {
    ...meta,
    lessons: CATALOG_LESSONS.filter((item) => item.moduleSlug === meta.slug),
    labs: CATALOG_LABS.filter((item) => item.moduleSlug === meta.slug),
    quiz,
  };
}

export function getAllCatalogCourseModules(): CourseModule[] {
  return MODULES_CATALOG.map(
    (meta) => getCatalogCourseModule(meta.slug)!,
  );
}

export function findCatalogLesson(
  moduleIdOrSlug: string,
  lessonIdOrSlug: string,
): { meta: ModuleMeta; lesson: LessonSummary } | null {
  const meta = findCatalogModuleMeta(moduleIdOrSlug);
  if (!meta) return null;
  const lesson = CATALOG_LESSONS.find(
    (item) =>
      item.moduleSlug === meta.slug &&
      (item.id === lessonIdOrSlug || item.slug === lessonIdOrSlug),
  );
  if (!lesson) return null;
  return { meta, lesson };
}

export function findCatalogLab(
  moduleIdOrSlug: string,
  labIdOrSlug: string,
): { meta: ModuleMeta; lab: LabSummary } | null {
  const meta = findCatalogModuleMeta(moduleIdOrSlug);
  if (!meta) return null;
  const lab = CATALOG_LABS.find(
    (item) =>
      item.moduleSlug === meta.slug &&
      (item.id === labIdOrSlug || item.slug === labIdOrSlug),
  );
  if (!lab) return null;
  return { meta, lab };
}

export function getCatalogLabById(labIdOrSlug: string): {
  meta: ModuleMeta;
  lab: LabSummary;
} | null {
  const lab = CATALOG_LABS.find(
    (item) => item.id === labIdOrSlug || item.slug === labIdOrSlug,
  );
  if (!lab) return null;
  const meta = findCatalogModuleMeta(lab.moduleId);
  if (!meta) return null;
  return { meta, lab };
}

export function getCatalogLabSteps(labId: string): LabStep[] | null {
  if (labId === FIRST_LAB_ID) return FIRST_LAB_STEPS;
  return ADDITIONAL_LAB_STEPS[labId] ?? null;
}
