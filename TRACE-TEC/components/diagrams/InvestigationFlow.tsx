"use client";

import {
  useCallback,
  useMemo,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Wrench } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { FLOW_MODULE_STYLES } from "@/lib/course/theme";
import type { FlowModule } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FlowStage {
  id: string;
  /** Short label rendered inside the React Flow node. */
  label: string;
  summary: string;
  details: string;
  actions: string[];
  tools: string[];
  output: string;
}

const FLOW_ORDER: FlowModule[] = ["disk", "memory", "network", "malware"];

const FLOW_TABS: Record<FlowModule, string> = {
  disk: "Disk",
  memory: "Memory",
  network: "Network",
  malware: "Malware",
};

/**
 * Default view is the disk flow, exactly:
 * Acquire Image → Verify Hash → Mount Filesystem → Carve Files → Timeline Analysis → Report
 */
const FLOWS: Record<FlowModule, FlowStage[]> = {
  disk: [
    {
      id: "acquire-image",
      label: "Acquire Image",
      summary: "Create a bit-stream copy without touching the source.",
      details:
        "Connect the seized drive through a hardware write blocker and capture every addressable sector to a forensically wiped target. Record the device serial, acquisition tool, start and end time, and operator.",
      actions: [
        "Photograph and log the device serial and condition",
        "Attach through a validated write blocker",
        "Capture a bit-stream image and acquisition log",
      ],
      tools: ["Tableau T8u", "dcfldd", "FTK Imager"],
      output: "evidence-usb-01.img + acquisition.log",
    },
    {
      id: "verify-hash",
      label: "Verify Hash",
      summary: "Prove the copy matches the source, bit for bit.",
      details:
        "Hash the source device before imaging and hash the resulting image afterward. Compare both SHA-256 digests with the reference manifest and store the result with the evidence.",
      actions: [
        "Compute SHA-256 of the image",
        "Compare against the source digest in the manifest",
        "Record matching hashes in the chain-of-custody log",
      ],
      tools: ["sha256sum", "hashdeep", "chain-of-custody.txt"],
      output: "Matching SHA-256 digest recorded for case TEC 042",
    },
    {
      id: "mount-filesystem",
      label: "Mount Filesystem",
      summary: "Expose the image read-only for safe analysis.",
      details:
        "Mount the image through a read-only loop device or open it in a forensic suite. Never analyze the original device, and never mount an image read-write — one write changes the evidence.",
      actions: [
        "Identify the partition layout (MBR / GPT)",
        "Mount or parse the image read-only",
        "Confirm the analysis host cannot write to the image",
      ],
      tools: ["ewfmount", "The Sleuth Kit", "Autopsy"],
      output: "Read-only mount of the FAT32 / NTFS volume",
    },
    {
      id: "carve-files",
      label: "Carve Files",
      summary: "Recover deleted files and inspect filesystem metadata.",
      details:
        "Start with metadata-aware recovery — deleted $MFT entries, directory entries, unallocated data runs — then carve raw unallocated space by file signature for anything the filesystem no longer remembers.",
      actions: [
        "List directory entries including deleted records",
        "Extract deleted files with metadata-aware tools",
        "Carve unallocated space by magic signature",
      ],
      tools: ["fls / icat", "foremost", "PhotoRec"],
      output: "Recovered files, $MFT records and carved objects",
    },
    {
      id: "timeline-analysis",
      label: "Timeline Analysis",
      summary: "Order file system activity around the incident.",
      details:
        "Correlate modified, accessed, changed and born timestamps with logs and network evidence. A focused timeline turns a folder of recovered files into a sequence of events that answers a specific investigative question.",
      actions: [
        "Normalize timestamps to UTC and flag clock skew",
        "Merge file system events with logs and alerts",
        "Focus the timeline on the window around the incident",
      ],
      tools: ["mactime", "log2timeline", "Timesketch"],
      output: "UTC timeline showing activity around 02:13 UTC",
    },
    {
      id: "report",
      label: "Report",
      summary: "Document findings so another examiner can reproduce them.",
      details:
        "State what each artifact shows, how you examined it, and which tools and versions you used. Separate observation from inference, include hashes and exhibits, and keep the language precise.",
      actions: [
        "Link every finding to an artifact and method",
        "Include hashes, tool versions and exhibit list",
        "Peer review before delivery or testimony",
      ],
      tools: ["Markdown notebook", "Hash manifest", "Peer review"],
      output: "Signed findings, exhibits and executive summary",
    },
  ],
  memory: [
    {
      id: "capture-memory",
      label: "Capture Memory",
      summary: "Preserve volatile RAM before it disappears.",
      details:
        "Capture physical memory with a trusted acquisition tool writing to external storage. Shutting the machine down first destroys the evidence you are trying to collect.",
      actions: [
        "Document the running system state",
        "Run a tested memory acquisition tool",
        "Hash the memory image immediately",
      ],
      tools: ["WinPmem", "LiME", "MemProcFS"],
      output: "memory.raw + SHA-256 hash",
    },
    {
      id: "build-profile",
      label: "Build Profile",
      summary: "Match the image with the right kernel and symbol table.",
      details:
        "Identify the operating system version and kernel build so analysis plugins can resolve kernel structures. A mismatched profile produces misleading process and socket output.",
      actions: [
        "Check the image banner for OS and build",
        "Generate or select the symbol profile",
        "Confirm plugin compatibility",
      ],
      tools: ["Volatility 3", "windows.info", "ISF symbols"],
      output: "Verified OS profile for the memory image",
    },
    {
      id: "enumerate-processes",
      label: "Enumerate Processes",
      summary: "List running processes and parent-child relationships.",
      details:
        "Walk the process list, then compare it against the active process linked list and session data. Hidden or unlinked processes and unusual parents are worth investigating.",
      actions: [
        "List active processes with IDs and parent IDs",
        "Build the process tree",
        "Flag orphaned or unlinked processes",
      ],
      tools: ["windows.pslist", "windows.pstree", "windows.psscan"],
      output: "Process tree with suspicious process IDs",
    },
    {
      id: "hunt-injection",
      label: "Hunt Injection",
      summary: "Find private executable memory that should not exist.",
      details:
        "Inspect each process's VAD tree. Private, writable and executable regions with no file backing — especially RWX — are classic indicators of injected code or shellcode.",
      actions: [
        "Review VAD protection flags and backing files",
        "Dump suspicious private RWX regions",
        "Disassemble or string-scan the dumped pages",
      ],
      tools: ["windows.malfind", "windows.vadinfo"],
      output: "Suspicious RWX region at 0x01C00000",
    },
    {
      id: "correlate-network",
      label: "Correlate Network",
      summary: "Tie memory-resident sockets to hosts and PCAPs.",
      details:
        "Memory often keeps connection state that logs missed. Match memory sockets with firewall logs and packet captures to identify command-and-control endpoints.",
      actions: [
        "List sockets with owning process IDs",
        "Match endpoints to PCAP conversations",
        "Pivot back to disk and log evidence",
      ],
      tools: ["windows.netscan", "Wireshark", "Zeek"],
      output: "Process-to-IP mapping for external connections",
    },
    {
      id: "memory-report",
      label: "Report",
      summary: "Record volatile findings while context is fresh.",
      details:
        "Summarize process, injection and network findings with exact commands and plugin versions. State clearly that memory is volatile and document how the image was preserved.",
      actions: [
        "Link findings to offsets and plugin output",
        "Record acquisition conditions and hashes",
        "Deliver findings for peer review",
      ],
      tools: ["Markdown notebook", "Hash manifest", "Peer review"],
      output: "Memory findings appendix",
    },
  ],
  network: [
    {
      id: "capture-traffic",
      label: "Capture Traffic",
      summary: "Record packets at a useful vantage point.",
      details:
        "Use a SPAN port or network tap to capture full packets with an accurate clock. Note where the capture sits in the topology so you know what it can and cannot see.",
      actions: [
        "Choose a span port or tap location",
        "Capture full packets with synchronized time",
        "Record capture filters and interface details",
      ],
      tools: ["tcpdump", "dumpcap", "Zeek"],
      output: "case-tec-042.pcapng",
    },
    {
      id: "filter-protocols",
      label: "Filter Protocols",
      summary: "Reduce noise with protocol and conversation views.",
      details:
        "Start broad, then narrow by protocol hierarchy, top talkers, endpoints and display filters. Separate ordinary background traffic from the handful of conversations that matter.",
      actions: [
        "Review protocol hierarchy and top conversations",
        "Filter by host, port and protocol",
        "Mark conversations of interest",
      ],
      tools: ["Wireshark", "tshark", "Zeek conn.log"],
      output: "Shortlist of suspicious conversations",
    },
    {
      id: "reconstruct-sessions",
      label: "Reconstruct Sessions",
      summary: "Follow streams to rebuild the conversation.",
      details:
        "Reassemble TCP and application streams so you can read what was actually requested and returned. This is where credentials sent in clear text or commands over HTTP become visible.",
      actions: [
        "Follow TCP and HTTP streams",
        "Decode relevant application protocols",
        "Annotate commands, credentials and responses",
      ],
      tools: ["Wireshark Follow Stream", "tshark -z follow"],
      output: "Reconstructed sessions with annotations",
    },
    {
      id: "extract-objects",
      label: "Extract Objects",
      summary: "Recover transferred files and payloads.",
      details:
        "Export objects transferred over HTTP, SMB, TFTP and other protocols. Hash each object and hand it to disk or malware analysis for corroboration.",
      actions: [
        "Export transferred files from streams",
        "Hash and label extracted objects",
        "Hand off payloads for static analysis",
      ],
      tools: ["Wireshark Export Objects", "NetworkMiner"],
      output: "Extracted payloads with hashes",
    },
    {
      id: "hunt-beacons",
      label: "Hunt Beacons",
      summary: "Spot regular callbacks and signs of exfiltration.",
      details:
        "Beaconing looks like a small, regular heartbeat to the same endpoint. Measure connection intervals and payload sizes, and look for large outbound transfers hidden in ordinary protocols.",
      actions: [
        "Measure connection intervals per endpoint",
        "Compare small periodic flows for regularity",
        "Flag large or unusual outbound transfers",
      ],
      tools: ["Zeek", "tshark", "RITA"],
      output: "Timed beacon candidates and exfil flows",
    },
    {
      id: "network-report",
      label: "Report",
      summary: "Describe network findings with packet references.",
      details:
        "Cite frame numbers, timestamps and stream indices so reviewers can locate each finding. Note capture vantage points and clock accuracy alongside the conclusions.",
      actions: [
        "Reference frame numbers and streams",
        "Document capture scope and clock sync",
        "Correlate with host evidence",
      ],
      tools: ["Markdown notebook", "Hash manifest", "Peer review"],
      output: "Network findings with packet references",
    },
  ],
  malware: [
    {
      id: "triage-hash",
      label: "Triage & Hash",
      summary: "Identify the sample without executing it.",
      details:
        "Record hashes, file type and imphash before doing anything else. Store the sample encrypted or zipped in a controlled folder and label it clearly.",
      actions: [
        "Hash the sample (MD5, SHA-1, SHA-256)",
        "Identify file type and packing",
        "Quarantine the sample in an isolated store",
      ],
      tools: ["sha256sum", "Detect It Easy", "file"],
      output: "Sample hash and quarantine record",
    },
    {
      id: "static-analysis",
      label: "Static Analysis",
      summary: "Read clues in strings, imports and structure.",
      details:
        "Extract readable strings, review imported functions and inspect headers without running the code. Static clues form hypotheses that dynamic analysis can confirm.",
      actions: [
        "Extract strings and encoded artifacts",
        "Inspect imports, sections and resources",
        "Record hypotheses to test dynamically",
      ],
      tools: ["strings", "capa", "Ghidra"],
      output: "Static indicators and hypothesis list",
    },
    {
      id: "detonate-sandbox",
      label: "Detonate in Sandbox",
      summary: "Execute only inside an isolated instrumented lab.",
      details:
        "Run the sample in a segmented sandbox with snapshots, process monitoring, file-system diffing and a simulated network. The lab must not reach production or the open internet unrestricted.",
      actions: [
        "Snapshot the isolated analysis VM",
        "Start process, registry and network monitors",
        "Detonate and capture telemetry",
      ],
      tools: ["Isolated VM", "Procmon", "INetSim"],
      output: "Behavioral trace and sandbox report",
    },
    {
      id: "observe-behavior",
      label: "Observe Behavior",
      summary: "Document what the sample actually does.",
      details:
        "Track process trees, files dropped, registry persistence and network attempts. Compare observed behavior with the hypotheses from static analysis.",
      actions: [
        "Record child processes and injected memory",
        "List dropped files and persistence keys",
        "Map attempted network callbacks",
      ],
      tools: ["Procmon", "Sysmon", "Wireshark"],
      output: "Behavior timeline with process tree",
    },
    {
      id: "extract-iocs",
      label: "Extract IOCs",
      summary: "Turn observed behavior into reusable detections.",
      details:
        "Capture hashes, domains, IP addresses, mutexes and file paths, then write robust YARA rules that match behavior or structure rather than brittle single strings.",
      actions: [
        "List indicators with context and confidence",
        "Write and test YARA rules",
        "Share indicators in a standard format",
      ],
      tools: ["YARA", "capa", "MISP"],
      output: "IOC list and tested YARA rule",
    },
    {
      id: "malware-report",
      label: "Report",
      summary: "Explain capability, impact and recommended actions.",
      details:
        "Summarize what the sample can do, what it did in the lab, and how defenders should detect and contain it. Separate confirmed behavior from inference.",
      actions: [
        "Link capabilities to observed evidence",
        "Document lab controls and limitations",
        "Deliver detections and containment guidance",
      ],
      tools: ["Markdown notebook", "Hash manifest", "Peer review"],
      output: "Malware analysis report + detections",
    },
  ],
};

type ForensicNodeData = {
  label: string;
  step: number;
  module: FlowModule;
  active: boolean;
} & Record<string, unknown>;

type ForensicNode = Node<ForensicNodeData, "forensic">;

function ForensicStageNode({ data }: NodeProps<ForensicNode>) {
  const style = FLOW_MODULE_STYLES[data.module];

  return (
    <div
      className={cn(
        "w-[118px] rounded-xl border bg-ytt-mid px-2.5 py-2 transition-all duration-200",
        data.active
          ? [
              style.border,
              style.bg,
              "shadow-[0_12px_28px_-18px_rgba(12,42,71,0.35)] dark:shadow-[0_12px_28px_-18px_rgba(0,0,0,0.9)]",
            ]
          : "border-ytt-line hover:border-ytt-line-strong",
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={false}
        className="!size-1.5 !border-0 !bg-transparent !opacity-0"
      />
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "font-mono text-[9px] leading-none font-semibold tracking-[0.14em]",
            data.active ? style.text : "text-ytt-muted",
          )}
        >
          {String(data.step + 1).padStart(2, "0")}
        </span>
        <span
          className={cn(
            "size-1.5 rounded-full",
            data.active ? style.dot : "bg-ytt-high",
          )}
          aria-hidden="true"
        />
      </div>
      <p className="mt-1.5 text-[11.5px] leading-[1.22] font-semibold text-ytt-text">
        {data.label}
      </p>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={false}
        className="!size-1.5 !border-0 !bg-transparent !opacity-0"
      />
    </div>
  );
}

const nodeTypes = { forensic: ForensicStageNode };

const NODE_SPACING_X = 138;

export interface InvestigationFlowProps {
  /** Which discipline's flow to show first. Defaults to the disk flow. */
  defaultModule?: FlowModule;
  className?: string;
  /** Fired when the learner clicks a stage or switches discipline tab. */
  onInteract?: () => void;
}

/**
 * Interactive horizontal DAG of the investigative workflow. Nodes are
 * clickable; the detail panel on the right expands on the selected stage.
 * Colors: disk = blue, memory = purple, network = green, malware = red.
 */
export function InvestigationFlow({
  defaultModule = "disk",
  className,
  onInteract,
}: InvestigationFlowProps) {
  const { theme } = useTheme();
  const [module, setModule] = useState<FlowModule>(defaultModule);
  const [selectedId, setSelectedId] = useState<string>(
    FLOWS[defaultModule][0].id,
  );

  const stages = FLOWS[module];
  const style = FLOW_MODULE_STYLES[module];
  const selectedStage = stages.find((stage) => stage.id === selectedId) ?? stages[0];
  const selectedIndex = stages.findIndex((stage) => stage.id === selectedStage.id);

  const nodes = useMemo<ForensicNode[]>(
    () =>
      stages.map((stage, index) => ({
        id: stage.id,
        type: "forensic",
        position: { x: index * NODE_SPACING_X, y: 0 },
        data: {
          label: stage.label,
          step: index,
          module,
          active: stage.id === selectedStage.id,
        },
        draggable: false,
        selectable: false,
      })),
    [stages, module, selectedStage.id],
  );

  const edges = useMemo<Edge[]>(
    () =>
      stages.slice(0, -1).map((stage, index) => ({
        id: `${stage.id}->${stages[index + 1].id}`,
        source: stage.id,
        target: stages[index + 1].id,
        type: "smoothstep",
        animated: true,
        style: { stroke: style.edge, strokeWidth: 1.6, strokeOpacity: 0.75 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: style.edge,
          width: 14,
          height: 14,
        },
      })),
    [stages, style.edge],
  );

  const handleModuleChange = useCallback(
    (next: FlowModule) => {
      setModule(next);
      setSelectedId(FLOWS[next][0].id);
      onInteract?.();
    },
    [onInteract],
  );

  const handleNodeClick = useCallback(
    (_event: ReactMouseEvent, node: ForensicNode) => {
      setSelectedId(node.id);
      onInteract?.();
    },
    [onInteract],
  );

  return (
    <div
      className={cn(
        "rounded-2xl border border-ytt-line bg-ytt-low/70 p-3 sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Investigation discipline"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FLOW_ORDER.map((key) => {
            const tabStyle = FLOW_MODULE_STYLES[key];
            const active = key === module;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleModuleChange(key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none sm:px-3",
                  active
                    ? tabStyle.activeTab
                    : tabStyle.idleTab,
                )}
              >
                <span
                  className={cn("size-1.5 rounded-full", tabStyle.dot)}
                  aria-hidden="true"
                />
                {FLOW_TABS[key]}
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-ytt-muted">
          Click a stage to inspect it
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ytt-body">
        {style.label}: {style.description}
      </p>

      <div className="mt-3 grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="h-[300px] overflow-hidden rounded-xl border border-ytt-line bg-ytt-page/80 sm:h-[320px]">
          <ReactFlow
            key={module}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={handleNodeClick}
            colorMode={theme}
            fitView
            fitViewOptions={{ padding: 0.08 }}
            minZoom={0.5}
            maxZoom={1.6}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            className="traceflow"
          >
            <Background
              gap={20}
              size={1.2}
              color="var(--ytt-flow-dot)"
            />
            <Controls
              showInteractive={false}
              fitViewOptions={{ padding: 0.08 }}
              className="!shadow-none"
            />
          </ReactFlow>
        </div>

        <motion.aside
          key={`${module}-${selectedStage.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-live="polite"
          className="flex flex-col rounded-xl border border-ytt-line bg-ytt-mid/80 p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide uppercase",
                style.border,
                style.bg,
                style.text,
              )}
            >
              <span className={cn("size-1.5 rounded-full", style.dot)} />
              Stage {selectedIndex + 1} of {stages.length}
            </span>
          </div>

          <h4 className="mt-3 text-base leading-snug font-bold text-ytt-text">
            {selectedStage.label}
          </h4>
          <p className={cn("mt-1 text-xs font-medium", style.text)}>
            {selectedStage.summary}
          </p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-ytt-body">
            {selectedStage.details}
          </p>

          <div className="mt-4">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
              What you do
            </p>
            <ul className="mt-2 space-y-1.5">
              {selectedStage.actions.map((action) => (
                <li
                  key={action}
                  className="flex items-start gap-2 text-[12.5px] leading-snug text-ytt-body"
                >
                  <ArrowRight
                    className={cn("mt-0.5 size-3 shrink-0", style.text)}
                    aria-hidden="true"
                  />
                  {action}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
              <Wrench className="size-3" aria-hidden="true" />
              Tools
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selectedStage.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-ytt-line bg-ytt-pill px-2 py-0.5 font-mono text-[10.5px] text-ytt-sky"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-ytt-line bg-ytt-page/70 p-2.5">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
              <Terminal className="size-3" aria-hidden="true" />
              Evidence out
            </p>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-ytt-sky">
              {selectedStage.output}
            </p>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
