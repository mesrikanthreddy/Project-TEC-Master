"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  FileText,
  FileWarning,
  Folder,
  FolderOpen,
  HardDrive,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FsNode {
  name: string;
  kind: "dir" | "file";
  size?: string;
  modified?: string;
  deletedAt?: string;
  deleted?: boolean;
  note?: string;
  children?: FsNode[];
}

const FILE_TREE: FsNode = {
  name: "evidence-usb-01.img",
  kind: "dir",
  note: "Read-only view of the verified bit-stream image (FAT32 volume). Nothing in this tree can be modified — every recovery happens on the copy.",
  children: [
    {
      name: "DCIM",
      kind: "dir",
      note: "Camera imports. Nothing in this folder relates to the finance alert.",
      children: [
        {
          name: "IMG_0413.jpg",
          kind: "file",
          size: "2.1 MB",
          modified: "2026-02-17 21:42 UTC",
          note: "JPEG photograph. EXIF timestamp falls inside the device-use window recorded on the custody log.",
        },
      ],
    },
    {
      name: "Documents",
      kind: "dir",
      note: "User documents. One deleted spreadsheet lines up with the incident timeline.",
      children: [
        {
          name: "Q3-forecast.xlsx",
          kind: "file",
          size: "48 KB",
          modified: "2026-02-18 22:10 UTC",
          note: "Allocated spreadsheet. The export that follows three minutes later pulls columns that match this workbook's header row.",
        },
        {
          name: "board-notes.docx",
          kind: "file",
          size: "31 KB",
          modified: "2026-02-16 18:05 UTC",
          note: "Allocated document. Contains meeting notes only; no indicators tied to the alert.",
        },
        {
          name: "finance_export.csv",
          kind: "file",
          deleted: true,
          size: "184 KB",
          modified: "2026-02-18 22:10 UTC",
          deletedAt: "2026-02-18 22:13 UTC",
          note: "Recovered from unallocated space by $MFT record 4821. Header row plus 4,821 transaction records. The deletion timestamp matches the 22:13 UTC alert to the minute.",
        },
        {
          name: "~$Q3-forecast.xlsx",
          kind: "file",
          size: "165 B",
          modified: "2026-02-18 22:09 UTC",
          note: "Office lock file left behind when the workbook was opened. Corroborates that Q3-forecast.xlsx was open at 22:09 UTC.",
        },
      ],
    },
    {
      name: "Users",
      kind: "dir",
      note: "User profiles and application data on the volume.",
      children: [
        {
          name: "m.chen",
          kind: "dir",
          note: "Profile for the workstation's primary user. Downloads holds the deleted executable.",
          children: [
            {
              name: "Desktop",
              kind: "dir",
              note: "Shortcuts and a plain-text notes file.",
              children: [
                {
                  name: "case-notes.txt",
                  kind: "file",
                  size: "1.2 KB",
                  modified: "2026-02-18 21:50 UTC",
                  note: "Plain-text reminder that reads: \"clear Downloads before handover\". Relevance is for the investigator to assess.",
                },
              ],
            },
            {
              name: "Downloads",
              kind: "dir",
              note: "Contains a deleted executable recovered by header carving and an unsigned updater staging folder.",
              children: [
                {
                  name: "invoice_2026-02.pdf",
                  kind: "file",
                  size: "312 KB",
                  modified: "2026-02-12 14:20 UTC",
                  note: "PDF invoice. Its metadata was checked for embedded scripts — none found.",
                },
                {
                  name: "setup.exe",
                  kind: "file",
                  deleted: true,
                  size: "1.4 MB",
                  modified: "2026-02-18 21:58 UTC",
                  deletedAt: "2026-02-18 21:58 UTC",
                  note: "Deleted PE executable recovered by MZ header carving from unallocated space. Submitted to the malware track for triage.",
                },
                {
                  name: "updater",
                  kind: "dir",
                  note: "Staging folder for an unsigned updater.",
                  children: [
                    {
                      name: "config.json",
                      kind: "file",
                      size: "2 KB",
                      modified: "2026-02-17 21:07 UTC",
                      note: "Small JSON configuration file. Contains a single endpoint URL — preserved for network correlation.",
                    },
                  ],
                },
              ],
            },
            {
              name: "AppData",
              kind: "dir",
              note: "Application data for the user profile.",
              children: [
                {
                  name: "Roaming",
                  kind: "dir",
                  note: "Roaming application state.",
                  children: [
                    {
                      name: "updater.log",
                      kind: "file",
                      size: "4 KB",
                      modified: "2026-02-18 22:12 UTC",
                      note: "Application log written 60 seconds before the alert. Correlates the updater staging folder with the deleted executable.",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "$RECYCLE.BIN",
      kind: "dir",
      note: "Recycler metadata and deleted items.",
      children: [
        {
          name: "$R9X2.csv",
          kind: "file",
          deleted: true,
          size: "184 KB",
          modified: "2026-02-18 22:10 UTC",
          deletedAt: "2026-02-18 22:13 UTC",
          note: "Deleted recycler copy of the finance export. Same size and header hash as finance_export.csv.",
        },
      ],
    },
    {
      name: "System Volume Information",
      kind: "dir",
      note: "Volume metadata maintained by Windows.",
      children: [
        {
          name: "UsnJrnl_$J",
          kind: "file",
          size: "96 KB",
          modified: "2026-02-18 22:13 UTC",
          note: "USN change journal fragment. Records the creation and deletion order of the files in Documents.",
        },
      ],
    },
  ],
};

const ROOT_PATH = `/${FILE_TREE.name}`;
const INITIAL_EXPANDED = new Set<string>([
  ROOT_PATH,
  `${ROOT_PATH}/Documents`,
  `${ROOT_PATH}/Users`,
  `${ROOT_PATH}/Users/m.chen`,
  `${ROOT_PATH}/Users/m.chen/Downloads`,
]);
const DEFAULT_SELECTED = `${ROOT_PATH}/Documents/finance_export.csv`;

interface IndexedNode {
  node: FsNode;
  path: string;
  parentPath: string | null;
}

function indexTree(
  node: FsNode,
  path: string,
  parentPath: string | null,
  map: Map<string, IndexedNode>,
) {
  map.set(path, { node, path, parentPath });
  for (const child of node.children ?? []) {
    indexTree(child, `${path}/${child.name}`, path, map);
  }
}

const TREE_INDEX = new Map<string, IndexedNode>();
indexTree(FILE_TREE, ROOT_PATH, null, TREE_INDEX);
const ALL_DIR_PATHS = [...TREE_INDEX.values()]
  .filter((entry) => entry.node.kind === "dir")
  .map((entry) => entry.path);

interface TreeRowProps {
  entryPath: string;
  expanded: Set<string>;
  selectedPath: string;
  onToggle: (path: string) => void;
  onSelect: (path: string) => void;
}

function TreeRow({
  entryPath,
  expanded,
  selectedPath,
  onToggle,
  onSelect,
}: TreeRowProps) {
  const entry = TREE_INDEX.get(entryPath);
  if (!entry) return null;

  const { node } = entry;
  const isDir = node.kind === "dir";
  const isOpen = expanded.has(entryPath);
  const isSelected = selectedPath === entryPath;
  const children = node.children ?? [];
  const hasChildren = isDir && children.length > 0;

  return (
    <li role="treeitem" aria-expanded={isDir ? isOpen : undefined} aria-selected={isSelected}>
      <button
        type="button"
        onClick={() => (isDir ? onToggle(entryPath) : onSelect(entryPath))}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ytt-accent/70",
          isSelected
            ? "bg-ytt-high/80 text-ytt-text"
            : "text-ytt-body hover:bg-ytt-high/60 hover:text-ytt-text",
        )}
      >
        {isDir ? (
          <motion.span
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="grid size-4 shrink-0 place-items-center text-ytt-muted"
            aria-hidden="true"
          >
            <ChevronRight className="size-3.5" />
          </motion.span>
        ) : (
          <span className="size-4 shrink-0" aria-hidden="true" />
        )}

        {isDir ? (
          isOpen ? (
            <FolderOpen className="size-4 shrink-0 text-ytt-accent" aria-hidden="true" />
          ) : (
            <Folder className="size-4 shrink-0 text-ytt-sky" aria-hidden="true" />
          )
        ) : node.deleted ? (
          <FileWarning className="size-4 shrink-0 text-rose-700 dark:text-rose-300" aria-hidden="true" />
        ) : (
          <FileText className="size-4 shrink-0 text-ytt-muted" aria-hidden="true" />
        )}

        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            isDir && "font-medium text-ytt-text",
            node.deleted && "text-rose-700 dark:text-rose-200/90",
          )}
        >
          {node.name}
        </span>

        {node.deleted && (
          <span className="hidden shrink-0 rounded border border-rose-500/25 dark:border-rose-400/25 bg-rose-500/10 dark:bg-rose-400/10 px-1.5 py-px text-[10px] font-medium text-rose-700 dark:text-rose-200 sm:inline">
            deleted
          </span>
        )}

        {!isDir && node.size && (
          <span className="hidden shrink-0 font-mono text-[10px] text-ytt-muted sm:inline">
            {node.size}
          </span>
        )}

        {hasChildren && (
          <span className="shrink-0 font-mono text-[10px] text-ytt-muted">
            {children.length}
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {hasChildren && isOpen && (
          <motion.ul
            key="children"
            role="group"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="ml-[13px] overflow-hidden border-l border-ytt-line pl-1.5"
          >
            {children.map((child) => (
              <TreeRow
                key={child.name}
                entryPath={`${entryPath}/${child.name}`}
                expanded={expanded}
                selectedPath={selectedPath}
                onToggle={onToggle}
                onSelect={onSelect}
              />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function SelectedDetail({ entryPath }: { entryPath: string }) {
  const entry = TREE_INDEX.get(entryPath) ?? TREE_INDEX.get(ROOT_PATH)!;
  const { node, path } = entry;
  const isDir = node.kind === "dir";
  const childCount = node.children?.length ?? 0;

  return (
    <motion.aside
      key={entryPath}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-col rounded-xl border border-ytt-line bg-ytt-mid/80 p-4"
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-xl border",
            node.deleted
              ? "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/10 dark:bg-rose-400/10 text-rose-700 dark:text-rose-300"
              : isDir
                ? "border-ytt-line bg-ytt-pill text-ytt-accent"
                : "border-ytt-line bg-ytt-pill text-ytt-sky",
          )}
          aria-hidden="true"
        >
          {node.deleted ? (
            <Trash2 className="size-4" />
          ) : isDir ? (
            <HardDrive className="size-4" />
          ) : (
            <FileText className="size-4" />
          )}
        </span>
        {node.deleted ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 dark:border-rose-400/30 bg-rose-500/10 dark:bg-rose-400/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-rose-700 dark:text-rose-200 uppercase">
            Deleted · recoverable
          </span>
        ) : (
          <span className="rounded-full border border-ytt-line bg-ytt-pill px-2 py-0.5 text-[10px] font-semibold tracking-wide text-ytt-sky uppercase">
            {isDir ? "Directory" : "Allocated"}
          </span>
        )}
      </div>

      <h4 className="mt-3 text-sm leading-snug font-semibold break-all text-ytt-text">
        {node.name}
      </h4>
      <p className="mt-1 font-mono text-[10.5px] leading-relaxed break-all text-ytt-muted">
        {path}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-2.5 py-2">
          <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
            {isDir ? "Children" : "Size"}
          </dt>
          <dd className="mt-0.5 font-mono text-[11.5px] text-ytt-text">
            {isDir ? `${childCount} items` : (node.size ?? "—")}
          </dd>
        </div>
        <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-2.5 py-2">
          <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
            {node.deleted ? "Deleted (UTC)" : "Modified (UTC)"}
          </dt>
          <dd className="mt-0.5 font-mono text-[10.5px] text-ytt-text">
            {node.deleted
              ? (node.deletedAt ?? "—")
              : (node.modified ?? "—")}
          </dd>
        </div>
      </dl>

      {node.deleted && node.modified && (
        <p className="mt-2 font-mono text-[10.5px] text-ytt-muted">
          Last modified: {node.modified}
        </p>
      )}

      {node.note && (
        <p className="mt-3.5 border-t border-ytt-line pt-3.5 text-[12.5px] leading-relaxed text-ytt-body">
          {node.note}
        </p>
      )}
    </motion.aside>
  );
}

export interface FilesystemTreeProps {
  className?: string;
  /** Fired whenever the learner expands a folder or selects a file. */
  onInteract?: () => void;
}

/**
 * Interactive, animated filesystem tree built from a verified USB image.
 * Folders expand/collapse with a height animation; selecting any file opens
 * its metadata and examiner notes in the detail panel.
 */
export function FilesystemTree({ className, onInteract }: FilesystemTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(INITIAL_EXPANDED),
  );
  const [selectedPath, setSelectedPath] = useState<string>(DEFAULT_SELECTED);

  const sortedSelected = useMemo(
    () => (TREE_INDEX.has(selectedPath) ? selectedPath : ROOT_PATH),
    [selectedPath],
  );

  function toggle(path: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
    onInteract?.();
  }

  function select(path: string) {
    setSelectedPath(path);
    onInteract?.();
  }

  function expandAll() {
    setExpanded(new Set(ALL_DIR_PATHS));
    onInteract?.();
  }

  function collapseAll() {
    setExpanded(new Set([ROOT_PATH]));
    onInteract?.();
  }

  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-ytt-line bg-ytt-low/70",
        className,
      )}
      aria-label="Filesystem tree workspace"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ytt-line px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Interactive workspace · Disk forensics
          </p>
          <h3 className="mt-1 text-base font-bold text-ytt-text">
            Filesystem tree
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-ytt-body">
            Expand folders to explore the read-only image. Select any file to
            inspect its metadata and examiner notes.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={expandAll}
            className="rounded-lg border border-ytt-line bg-ytt-mid px-2.5 py-1.5 text-[11px] font-medium text-ytt-sky transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="rounded-lg border border-ytt-line bg-ytt-mid px-2.5 py-1.5 text-[11px] font-medium text-ytt-sky transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
          >
            Collapse all
          </button>
        </div>
      </div>

      <div className="grid gap-4 p-3 sm:p-4 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="scrollbar-slim max-h-[430px] overflow-y-auto rounded-xl border border-ytt-line bg-ytt-page/70 p-2">
          <ul role="tree" aria-label="Evidence filesystem tree" className="space-y-0.5">
            <TreeRow
              entryPath={ROOT_PATH}
              expanded={expanded}
              selectedPath={sortedSelected}
              onToggle={toggle}
              onSelect={select}
            />
          </ul>
        </div>

        <SelectedDetail entryPath={sortedSelected} />
      </div>
    </section>
  );
}
