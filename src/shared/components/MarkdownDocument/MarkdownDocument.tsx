import type { ReactNode } from 'react';
import Markdown, { type Components } from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { toHeadingId } from '@/shared/utils/markdown.utils';

// SECTION A — element styling (raw HTML in the markdown is never rendered)
function textOf(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(textOf).join('');
  if (children && typeof children === 'object' && 'props' in children) {
    return textOf((children.props as { children?: ReactNode }).children);
  }
  return '';
}

const LINK_CLASS_NAME =
  'font-medium text-brand-600 underline-offset-2 hover:underline dark:text-brand-300';

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ children }) => <h1 className="mb-4 text-2xl font-bold">{children}</h1>,
  h2: ({ children }) => (
    <h2
      id={toHeadingId(textOf(children))}
      className="mt-10 mb-3 scroll-mt-20 border-b border-border pb-2 text-xl font-bold"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-6 mb-2 text-base font-semibold">{children}</h3>,
  p: ({ children }) => <p className="my-2 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-6">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  a: ({ children, href = '' }) =>
    // App paths ("/day-planner") stay in the single-page app; anchors and outside links don't.
    href.startsWith('/') ? (
      <Link to={href} className={LINK_CLASS_NAME}>
        {children}
      </Link>
    ) : (
      <a
        href={href}
        className={LINK_CLASS_NAME}
        {...(href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    ),
  hr: () => <hr className="my-6 border-border" />,
  blockquote: ({ children }) => (
    <blockquote className="my-4 rounded-xxs border-l-4 border-warning-main bg-warning-surface px-4 py-2">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-xxs bg-bg-1 px-1.5 py-0.5 font-mono text-[0.85em]">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="my-4 overflow-x-auto rounded-xxs bg-bg-1 p-4 text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto rounded-xxs border border-border">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-bg-1 text-left">{children}</thead>,
  th: ({ children }) => <th className="px-3 py-2 font-semibold whitespace-nowrap">{children}</th>,
  td: ({ children }) => <td className="border-t border-border px-3 py-2 align-top">{children}</td>,
};

type MarkdownDocumentProps = {
  markdown: string;
};

/** Renders a markdown document (GitHub-flavoured: tables, task lists) with the app's tokens. */
const MarkdownDocument = ({ markdown }: MarkdownDocumentProps) => (
  <div className="text-sm text-text-primary">
    <Markdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
      {markdown}
    </Markdown>
  </div>
);

export default MarkdownDocument;
