import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/**
 * A deliberately small Markdown renderer for article bodies.
 *
 * It never injects HTML: every construct is mapped to React elements, so stored
 * content cannot introduce script tags even if an administrator pastes markup.
 * Supported: ## / ### headings, paragraphs, bold, inline code, links, ordered
 * and unordered lists, blockquotes and simple tables.
 */
const INLINE_PATTERN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function safeHref(href: string): string | null {
  if (href.startsWith("/")) return href;
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    return null;
  }
  return null;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(INLINE_PATTERN).filter((part) => part !== "");

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-bold text-ink-950">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="rounded-xs border border-line bg-paper px-1.5 py-0.5 text-[0.8125rem] text-ink-900"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (linkMatch) {
      const label = linkMatch[1] ?? "";
      const href = safeHref(linkMatch[2] ?? "");
      if (!href) return <span key={key}>{label}</span>;
      const isExternal = href.startsWith("http");
      return (
        <a
          key={key}
          href={href}
          className="font-semibold text-seal-700 underline decoration-seal-400/50 decoration-1 underline-offset-4 transition-colors hover:text-seal-600"
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      );
    }

    return <span key={key}>{part}</span>;
  });
}

export function Markdown({ content, className }: { content: string; className?: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  const nextKey = () => `md-${key++}`;

  while (index < lines.length) {
    const line = lines[index] ?? "";

    if (!line.trim()) {
      index += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={nextKey()}
          className="mt-8 mb-3 text-base font-bold text-ink-950"
        >
          {renderInline(line.slice(4), nextKey())}
        </h3>,
      );
      index += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={nextKey()}
          className="mt-11 mb-4 border-t border-line-strong pt-5 text-xl font-extrabold text-ink-950 sm:text-[1.375rem]"
        >
          {renderInline(line.slice(3), nextKey())}
        </h2>,
      );
      index += 1;
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && (lines[index] ?? "").trim().startsWith("|")) {
        const raw = (lines[index] ?? "").trim();
        const cells = raw
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());
        rows.push(cells);
        index += 1;
      }

      const [headerRow, ...rest] = rows;
      const bodyRows = rest.filter(
        (row) => !row.every((cell) => /^:?-{2,}:?$/.test(cell)),
      );

      if (headerRow) {
        blocks.push(
          <div key={nextKey()} className="my-6 overflow-x-auto border border-line">
            <table className="w-full border-collapse text-start text-[0.8125rem]">
              <thead className="bg-paper">
                <tr>
                  {headerRow.map((cell, cellIndex) => (
                    <th
                      key={`${cellIndex}-${cell}`}
                      scope="col"
                      className="border-b border-line-strong px-4 py-3 text-start font-bold text-ink-950"
                    >
                      {renderInline(cell, nextKey())}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-line last:border-0">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-3 text-ink-700">
                        {renderInline(cell, nextKey())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (index < lines.length && (lines[index] ?? "").startsWith("> ")) {
        quote.push((lines[index] ?? "").slice(2));
        index += 1;
      }
      blocks.push(
        <blockquote
          key={nextKey()}
          className="my-6 border-s-2 border-seal-600 bg-sheet py-3 pe-5 ps-4 text-[0.875rem] leading-8 text-ink-700"
        >
          {renderInline(quote.join(" "), nextKey())}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*] /.test(line)) {
      const listItems: string[] = [];
      while (index < lines.length && /^[-*] /.test(lines[index] ?? "")) {
        listItems.push((lines[index] ?? "").slice(2));
        index += 1;
      }
      blocks.push(
        <ul key={nextKey()} className="my-5 divide-y divide-line-faint border-y border-line-faint">
          {listItems.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="flex gap-3 py-2.5 text-[0.9375rem] leading-8 text-ink-700"
            >
              <span
                aria-hidden="true"
                className="mt-3.5 size-1.5 shrink-0 bg-seal-600"
              />
              <span>{renderInline(item, nextKey())}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const listItems: string[] = [];
      while (index < lines.length && /^\d+\. /.test(lines[index] ?? "")) {
        listItems.push((lines[index] ?? "").replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={nextKey()} className="my-5 list-decimal space-y-2.5 ps-6">
          {listItems.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="text-[0.9375rem] leading-8 text-ink-700 marker:font-bold marker:text-seal-600"
            >
              {renderInline(item, nextKey())}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      index < lines.length &&
      (lines[index] ?? "").trim() &&
      !/^(#{2,3} |[-*] |\d+\. |> |\|)/.test(lines[index] ?? "")
    ) {
      paragraph.push((lines[index] ?? "").trim());
      index += 1;
    }

    blocks.push(
      <p key={nextKey()} className="my-4 text-[0.9375rem] leading-8 text-ink-700">
        {renderInline(paragraph.join(" "), nextKey())}
      </p>,
    );
  }

  return <div className={cn("max-w-none", className)}>{blocks}</div>;
}
