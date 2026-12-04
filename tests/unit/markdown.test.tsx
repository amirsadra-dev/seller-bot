import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Markdown } from "@/components/ui/markdown";

function render(content: string): string {
  return renderToStaticMarkup(<Markdown content={content} />);
}

describe("markdown renderer", () => {
  it("renders headings, paragraphs and bold text", () => {
    const html = render("## عنوان\n\nیک **متن مهم** در پاراگراف.");
    expect(html).toContain("<h2");
    expect(html).toContain("عنوان");
    expect(html).toContain("<strong");
    expect(html).toContain("متن مهم");
  });

  it("renders lists and tables", () => {
    const html = render("- یک\n- دو\n\n| ستون | مقدار |\n| --- | --- |\n| الف | ۱ |");
    expect(html).toContain("<ul");
    expect(html).toContain("<table");
    expect(html).toContain("<th");
    expect(html).toContain("ستون");
  });

  it("never emits raw HTML from content", () => {
    const html = render('<script>alert("xss")</script>\n\n<img src=x onerror=alert(1)>');
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;script&gt;");
  });

  it("drops unsafe link protocols", () => {
    const html = render("[بد](javascript:alert(1))");
    expect(html).not.toContain("javascript:");
  });

  it("keeps internal and https links", () => {
    const html = render("[داخلی](/contact) و [بیرونی](https://example.com)");
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="https://example.com/"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
});
