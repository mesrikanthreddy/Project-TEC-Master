import { codeToHtml } from "shiki";

const DEFAULT_THEME = "github-dark-default";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * Server-side Shiki highlight used by the landing hero terminal and any
 * static code exhibit. Falls back to a plain escaped <pre> if highlighting
 * ever fails so the page still renders.
 */
export async function highlightCode(
  code: string,
  lang = "bash",
  theme = DEFAULT_THEME,
): Promise<string> {
  try {
    return await codeToHtml(code.trim(), { lang, theme });
  } catch {
    return `<pre><code>${escapeHtml(code)}</code></pre>`;
  }
}
