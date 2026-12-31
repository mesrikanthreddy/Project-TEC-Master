import { readFile } from "node:fs/promises";
import path from "node:path";

const CONTENT_ROOT = path.join(process.cwd(), "content");

/**
 * Reads an MDX lesson from /content. Only trusted catalog paths are passed
 * here, but we still enforce that the resolved path stays inside the content
 * directory. Files are bundled for Vercel via outputFileTracingIncludes in
 * next.config.ts.
 */
export async function readContentFile(relativePath: string): Promise<string> {
  const resolved = path.resolve(CONTENT_ROOT, relativePath);
  const rootWithSeparator = `${CONTENT_ROOT}${path.sep}`;

  if (resolved !== CONTENT_ROOT && !resolved.startsWith(rootWithSeparator)) {
    throw new Error("Refusing to read content outside the content directory");
  }

  return readFile(resolved, "utf8");
}
