import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { FilesystemTree } from "@/components/diagrams/FilesystemTree";
import { MemoryMap } from "@/components/diagrams/MemoryMap";
import { Callout } from "./Callout";

const prettyCodeOptions: PrettyCodeOptions = {
  theme: "github-dark-default",
  keepBackground: false,
};

const mdxComponents = {
  Callout,
  MemoryMap,
  FilesystemTree,
};

const mdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
} as const;

/**
 * Server-rendered MDX for bundled theory lessons. Interactive diagram
 * components are available directly inside lesson markdown.
 */
export async function LessonContent({ source }: { source: string }) {
  return (
    <div className="prose-forensic">
      <MDXRemote
        source={source}
        components={mdxComponents}
        // The plugin tuple is structurally valid PluggableList at runtime;
        // next-mdx-remote's unified typings are narrower than our tuple.
        options={{ mdxOptions: mdxOptions as never }}
      />
    </div>
  );
}
