import type { FlowModule, ModuleAccent } from "@/lib/types";

export interface AccentStyle {
  /** Primary text tint for the module. */
  text: string;
  /** Tinted surface. */
  bg: string;
  /** Tinted border. */
  border: string;
  /** Solid color block / bar. */
  solid: string;
  /** Soft glow for featured cards. */
  glow: string;
  /** Small dot / indicator. */
  dot: string;
  /** Tailwind gradient pair for decorative headers. */
  gradient: string;
}

/**
 * Module accent map. Static class strings only so Tailwind can see every
 * utility at build time. Cyan is the YTT accent; remaining hues distinguish
 * the forensic disciplines without leaving the navy palette.
 */
export const ACCENT_STYLES: Record<ModuleAccent, AccentStyle> = {
  cyan: {
    text: "text-ytt-accent",
    bg: "bg-ytt-accent/10",
    border: "border-ytt-accent/30",
    solid: "bg-ytt-accent",
    glow: "shadow-[0_24px_80px_-40px_rgba(50,173,224,0.55)]",
    dot: "bg-ytt-accent",
    gradient: "from-ytt-accent/20 via-ytt-blue-mid/10 to-transparent",
  },
  blue: {
    text: "text-[#1e50a0] dark:text-[#73A8FF]",
    bg: "bg-[#73A8FF]/10",
    border: "border-[#73A8FF]/30",
    solid: "bg-[#73A8FF]",
    glow: "shadow-[0_24px_80px_-40px_rgba(115,168,255,0.5)]",
    dot: "bg-[#73A8FF]",
    gradient: "from-[#73A8FF]/20 via-ytt-blue-mid/10 to-transparent",
  },
  violet: {
    text: "text-[#6d28d9] dark:text-[#A78BFA]",
    bg: "bg-[#A78BFA]/10",
    border: "border-[#A78BFA]/30",
    solid: "bg-[#A78BFA]",
    glow: "shadow-[0_24px_80px_-40px_rgba(167,139,250,0.5)]",
    dot: "bg-[#A78BFA]",
    gradient: "from-[#A78BFA]/20 via-[#2D72C0]/10 to-transparent",
  },
  emerald: {
    text: "text-[#047857] dark:text-[#34D399]",
    bg: "bg-[#34D399]/10",
    border: "border-[#34D399]/30",
    solid: "bg-[#34D399]",
    glow: "shadow-[0_24px_80px_-40px_rgba(52,211,153,0.45)]",
    dot: "bg-[#34D399]",
    gradient: "from-[#34D399]/20 via-[#2D72C0]/10 to-transparent",
  },
  rose: {
    text: "text-[#be123c] dark:text-[#FB7185]",
    bg: "bg-[#FB7185]/10",
    border: "border-[#FB7185]/30",
    solid: "bg-[#FB7185]",
    glow: "shadow-[0_24px_80px_-40px_rgba(251,113,133,0.45)]",
    dot: "bg-[#FB7185]",
    gradient: "from-[#FB7185]/20 via-[#A78BFA]/10 to-transparent",
  },
  amber: {
    text: "text-[#b45309] dark:text-[#FBBF24]",
    bg: "bg-[#FBBF24]/10",
    border: "border-[#FBBF24]/30",
    solid: "bg-[#FBBF24]",
    glow: "shadow-[0_24px_80px_-40px_rgba(251,191,36,0.45)]",
    dot: "bg-[#FBBF24]",
    gradient: "from-[#FBBF24]/20 via-[#FB7185]/10 to-transparent",
  },
  slate: {
    text: "text-ytt-sky",
    bg: "bg-ytt-sky/10",
    border: "border-ytt-sky/30",
    solid: "bg-ytt-sky",
    glow: "shadow-[0_24px_80px_-40px_rgba(137,195,245,0.45)]",
    dot: "bg-ytt-sky",
    gradient: "from-ytt-sky/20 via-ytt-blue-mid/10 to-transparent",
  },
};

/**
 * React Flow node colors follow the spec:
 * disk = blue, memory = purple, network = green, malware = red.
 */
export interface FlowModuleStyle {
  label: string;
  description: string;
  text: string;
  bg: string;
  border: string;
  dot: string;
  edge: string;
  activeTab: string;
  idleTab: string;
  headerBar: string;
}

export const FLOW_MODULE_STYLES: Record<FlowModule, FlowModuleStyle> = {
  disk: {
    label: "Disk forensics",
    description: "Acquire, verify, mount, carve, build a timeline, report.",
    text: "text-[#1e50a0] dark:text-[#73A8FF]",
    bg: "bg-[#73A8FF]/10",
    border: "border-[#73A8FF]/40",
    dot: "bg-[#73A8FF]",
    edge: "#73A8FF",
    activeTab: "border-[#73A8FF]/60 bg-[#73A8FF]/15 text-[#1e50a0] dark:border-[#73A8FF]/50 dark:bg-[#73A8FF]/15 dark:text-[#A9CBFF]",
    idleTab: "border-transparent text-ytt-body hover:border-ytt-line hover:text-ytt-text",
    headerBar: "bg-[#73A8FF]",
  },
  memory: {
    label: "Memory forensics",
    description: "Capture volatile memory, profile it, and find injected code.",
    text: "text-[#6d28d9] dark:text-[#A78BFA]",
    bg: "bg-[#A78BFA]/10",
    border: "border-[#A78BFA]/40",
    dot: "bg-[#A78BFA]",
    edge: "#A78BFA",
    activeTab: "border-[#A78BFA]/60 bg-[#A78BFA]/15 text-[#6d28d9] dark:border-[#A78BFA]/50 dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]",
    idleTab: "border-transparent text-ytt-body hover:border-ytt-line hover:text-ytt-text",
    headerBar: "bg-[#A78BFA]",
  },
  network: {
    label: "Network forensics",
    description: "Follow packets from capture through session reconstruction.",
    text: "text-[#047857] dark:text-[#34D399]",
    bg: "bg-[#34D399]/10",
    border: "border-[#34D399]/40",
    dot: "bg-[#34D399]",
    edge: "#34D399",
    activeTab: "border-[#34D399]/60 bg-[#34D399]/15 text-[#047857] dark:border-[#34D399]/50 dark:bg-[#34D399]/15 dark:text-[#6EE7B7]",
    idleTab: "border-transparent text-ytt-body hover:border-ytt-line hover:text-ytt-text",
    headerBar: "bg-[#34D399]",
  },
  malware: {
    label: "Malware analysis",
    description: "Triage a sample safely, then observe what it does.",
    text: "text-[#b91c1c] dark:text-[#F87171]",
    bg: "bg-[#F87171]/10",
    border: "border-[#F87171]/40",
    dot: "bg-[#F87171]",
    edge: "#F87171",
    activeTab: "border-[#F87171]/60 bg-[#F87171]/15 text-[#b91c1c] dark:border-[#F87171]/50 dark:bg-[#F87171]/15 dark:text-[#FCA5A5]",
    idleTab: "border-transparent text-ytt-body hover:border-ytt-line hover:text-ytt-text",
    headerBar: "bg-[#F87171]",
  },
};

/** Fixed module accent ordering used by charts and legends. */
export const ACCENT_HEX: Record<ModuleAccent, string> = {
  cyan: "#32ADE0",
  blue: "#73A8FF",
  violet: "#A78BFA",
  emerald: "#34D399",
  rose: "#FB7185",
  amber: "#FBBF24",
  slate: "#89C3F5",
};
