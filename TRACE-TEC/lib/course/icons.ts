import {
  Bug,
  Compass,
  FileText,
  HardDrive,
  MemoryStick,
  Network,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

/** Maps ModuleMeta.icon keys from the catalog to Lucide icons. */
export const MODULE_ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  "hard-drive": HardDrive,
  "memory-stick": MemoryStick,
  network: Network,
  bug: Bug,
  smartphone: Smartphone,
  "file-text": FileText,
};

export function getModuleIcon(key: string | undefined): LucideIcon {
  return (key && MODULE_ICONS[key]) || Compass;
}
