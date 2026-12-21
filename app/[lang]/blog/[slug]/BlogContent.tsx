import type { CSSProperties, ReactElement, ReactNode } from "react";
import { Children, isValidElement } from "react";
import ReactMarkdown from "react-markdown";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import csharp from "react-syntax-highlighter/dist/esm/languages/prism/csharp";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import docker from "react-syntax-highlighter/dist/esm/languages/prism/docker";
import go from "react-syntax-highlighter/dist/esm/languages/prism/go";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import yaml from "react-syntax-highlighter/dist/esm/languages/prism/yaml";
import remarkGfm from "remark-gfm";
import { CopyButton } from "@/components/blog/CopyButton";
import { translations } from "@/lib/i18n/translations";

SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("sh", bash);
SyntaxHighlighter.registerLanguage("shell", bash);
SyntaxHighlighter.registerLanguage("csharp", csharp);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("docker", docker);
SyntaxHighlighter.registerLanguage("dockerfile", docker);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("js", javascript);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("md", markdown);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("py", python);
SyntaxHighlighter.registerLanguage("sql", sql);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);
SyntaxHighlighter.registerLanguage("yaml", yaml);
SyntaxHighlighter.registerLanguage("yml", yaml);

// Code panels stay dark in both themes; every token colour is ≥4.5:1 on #0C0E11.
const codeTheme: Record<string, CSSProperties> = {
  'code[class*="language-"]': { color: "#D4D4CF" },
  'pre[class*="language-"]': { color: "#D4D4CF" },
  comment: { color: "#8A8F98", fontStyle: "italic" },
  prolog: { color: "#8A8F98" },
  doctype: { color: "#8A8F98" },
  cdata: { color: "#8A8F98" },
  punctuation: { color: "#9BA1AA" },
  operator: { color: "#9BA1AA" },
  keyword: { color: "#C6F432" },
  atrule: { color: "#C6F432" },
  important: { color: "#C6F432" },
  tag: { color: "#C6F432" },
  selector: { color: "#C6F432" },
  string: { color: "#E6C88A" },
  char: { color: "#E6C88A" },
  "attr-value": { color: "#E6C88A" },
  regex: { color: "#E6C88A" },
  url: { color: "#E6C88A" },
  inserted: { color: "#A8D8A0" },
  deleted: { color: "#F29B8F" },
  number: { color: "#9CC4F2" },
  boolean: { color: "#9CC4F2" },
  constant: { color: "#9CC4F2" },
  symbol: { color: "#9CC4F2" },
  function: { color: "#F2F2EF" },
  "class-name": { color: "#F2F2EF" },
  builtin: { color: "#B9C0CA" },
  property: { color: "#B9C0CA" },
  "attr-name": { color: "#B9C0CA" },
  variable: { color: "#B9C0CA" },
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll(/[^\w\s-]/g, "")
    .replaceAll(/[\s_]+/g, "-")
    .replaceAll(/^-+|-+$/g, "");
}

function extractText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) return children.map(extractText).join("");
  if (isValidElement(children)) {
    return extractText(
      (children as ReactElement<{ children?: ReactNode }>).props.children,
    );
  }
  return "";
}

type BlogT = typeof translations.en.sections.blog;

interface HeadingProps {
  level: 2 | 3 | 4;
  children?: ReactNode;
  blogT: BlogT;
}

function HeadingWithAnchor({ level, children, blogT }: HeadingProps) {
  const Tag = `h${level}` as "h2" | "h3" | "h4";
  const id = slugify(extractText(children));

  return (
    <Tag id={id} className="group relative scroll-mt-28">
      {children}
      <CopyButton
        anchorId={id}
        label={blogT.copyLink}
        copiedLabel={blogT.copied}
        className="ml-1 align-middle opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
      />
    </Tag>
  );
}

function isMarkdownTable(content: string): boolean {
  const lines = content
    .trim()
    .split("\n")
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) return false;
  const tableLines = lines.filter(
    (line) => line.trim().startsWith("|") && line.trim().includes("|"),
  );
  return tableLines.length >= Math.ceil(lines.length * 0.7);
}

interface ParsedTable {
  headers: string[];
  rows: string[][];
}

function parseMarkdownTable(content: string): ParsedTable {
  const headers: string[] = [];
  const rows: string[][] = [];

  for (const raw of content.trim().split("\n")) {
    const line = raw.trim();
    if (!line.startsWith("|")) continue;
    if (/^\|[\s\-:]+\|/.test(line)) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (headers.length === 0) headers.push(...cells);
    else rows.push(cells);
  }

  return { headers, rows };
}

const tableFrame =
  "not-prose my-8 max-w-full overflow-x-auto rounded-lg border border-line";
const tableClass =
  "w-full min-w-[520px] border-collapse text-left text-[15px] [&_tbody_tr:last-child_td]:border-b-0";
const thClass =
  "border-b border-line-strong bg-panel-2 px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground whitespace-nowrap";
const tdClass =
  "border-b border-line px-4 py-3 align-top leading-relaxed text-foreground/85";

function MarkdownTable({ content }: { content: string }) {
  const { headers, rows } = parseMarkdownTable(content);
  return (
    <div className={tableFrame}>
      <table className={tableClass}>
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th key={i} scope="col" className={thClass}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className={tdClass}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface CodeBlockProps {
  code: string;
  language: string;
  blogT: BlogT;
}

function CodeBlock({ code, language, blogT }: CodeBlockProps) {
  const text = code.replace(/\n$/, "");
  const highlighted = language && language !== "text";

  return (
    <figure className="not-prose group relative my-8 overflow-hidden rounded-lg border border-[#1C1F24] bg-[#0C0E11]">
      <figcaption className="flex h-9 items-center justify-between border-b border-[#1C1F24] pl-4 pr-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#8A8F98]">
        <span>{language || "text"}</span>
        <CopyButton
          value={text}
          label={blogT.copyCode}
          copiedLabel={blogT.copied}
          className="size-7 text-[#8A8F98] hover:bg-[#1C1F24] hover:text-[#EDEDEA]"
        />
      </figcaption>
      <div className="overflow-x-auto">
        {highlighted ? (
          <SyntaxHighlighter
            language={language}
            style={codeTheme}
            customStyle={{
              margin: 0,
              padding: "1rem 1.25rem",
              background: "transparent",
              fontSize: "0.875rem",
              lineHeight: "1.7",
            }}
            codeTagProps={{
              style: { fontFamily: "var(--font-geist-mono), ui-monospace" },
            }}
          >
            {text}
          </SyntaxHighlighter>
        ) : (
          <pre className="m-0 px-5 py-4 font-mono text-sm leading-relaxed text-[#D4D4CF]">
            <code>{text}</code>
          </pre>
        )}
      </div>
    </figure>
  );
}

interface BlogContentProps {
  content: string;
  lang: string;
}

export function BlogContent({ content, lang }: BlogContentProps) {
  const blogT =
    translations[lang]?.sections.blog ?? translations.en.sections.blog;

  return (
    <article className="prose prose-system min-w-0 max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // The page owns the only <h1>; a stray markdown "#" becomes a section heading.
          h1: ({ children }) => (
            <HeadingWithAnchor level={2} blogT={blogT}>
              {children}
            </HeadingWithAnchor>
          ),
          h2: ({ children }) => (
            <HeadingWithAnchor level={2} blogT={blogT}>
              {children}
            </HeadingWithAnchor>
          ),
          h3: ({ children }) => (
            <HeadingWithAnchor level={3} blogT={blogT}>
              {children}
            </HeadingWithAnchor>
          ),
          h4: ({ children }) => (
            <HeadingWithAnchor level={4} blogT={blogT}>
              {children}
            </HeadingWithAnchor>
          ),
          // pre renders the whole block, so `code` below only ever sees inline code.
          pre: ({ children }) => {
            let code = "";
            let className = "";
            Children.forEach(children, (child) => {
              if (isValidElement(child)) {
                const props = child.props as {
                  children?: ReactNode;
                  className?: string;
                };
                code = extractText(props.children);
                className = props.className ?? "";
              }
            });

            if (!className && isMarkdownTable(code)) {
              return <MarkdownTable content={code} />;
            }

            const language = /language-([\w-]+)/.exec(className)?.[1] ?? "";
            return <CodeBlock code={code} language={language} blogT={blogT} />;
          },
          code: ({ children }) => (
            <code className="rounded border border-line bg-panel-2 px-1.5 py-0.5 font-mono text-[0.85em] font-normal before:content-none after:content-none">
              {children}
            </code>
          ),
          a: ({ href, children }) => {
            const isExternal =
              href?.startsWith("http") || href?.startsWith("//");
            return (
              <a
                href={href}
                {...(isExternal && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="font-medium underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            if (!src || typeof src !== "string") return null;
            return (
              // biome-ignore lint/performance/noImgElement: markdown images have unknown dimensions; next/image needs them
              <img // eslint-disable-line @next/next/no-img-element
                src={src}
                alt={alt ?? ""}
                loading="lazy"
                decoding="async"
                className="my-8 w-full rounded-lg border border-line"
              />
            );
          },
          table: ({ children }) => (
            <div className={tableFrame}>
              <table className={tableClass}>{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th scope="col" className={thClass}>
              {children}
            </th>
          ),
          td: ({ children }) => <td className={tdClass}>{children}</td>,
          // GFM task items: the label gives the disabled checkbox its item text as a name.
          li: ({ className, children }) =>
            className?.includes("task-list-item") ? (
              <li className={className}>
                {/* biome-ignore lint/a11y/noLabelWithoutControl: children start with GFM's checkbox input */}
                <label>{children}</label>
              </li>
            ) : (
              <li className={className}>{children}</li>
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
