export interface MarkdownHeading {
  id: string;
  title: string;
}

/** Removes a leading `--- … ---` front-matter block. */
export function stripFrontMatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

/** Stable anchor id for a heading. Works for any script (e.g. Bangla). */
export function toHeadingId(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[()[\]{}.,:;!?'"`*_~/\\|<>]/g, '')
    .replace(/\s+/g, '-');
}

/** Level-2 headings (`## …`) for a table of contents. */
export function getLevelTwoHeadings(markdown: string): MarkdownHeading[] {
  return Array.from(markdown.matchAll(/^## (.+)$/gm), (match) => {
    const title = match[1].trim();
    return { id: toHeadingId(title), title };
  });
}

export interface BusinessRulesDocument {
  content: string;
  headings: MarkdownHeading[];
}

/** Prepare a raw markdown file once (at module level): drop front matter, collect headings. */
export function toBusinessRulesDocument(markdown: string): BusinessRulesDocument {
  const content = stripFrontMatter(markdown);
  return { content, headings: getLevelTwoHeadings(content) };
}
