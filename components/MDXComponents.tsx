import { CodeBlock } from "./CodeBlock";
import { Callout } from "./Callout";
import { Step, Steps } from "./Step";

export const mdxComponents = {
  // Custom components
  CodeBlock,
  Callout,
  Step,
  Steps,

  // Override default HTML elements
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className="mb-6 mt-8 scroll-mt-24 text-4xl font-bold text-slate-900 dark:text-slate-100"
      {...props}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mb-4 mt-8 scroll-mt-24 border-b border-slate-200 pb-2 text-3xl font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mb-3 mt-6 scroll-mt-24 text-2xl font-semibold text-slate-900 dark:text-slate-100"
      {...props}
    />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className="mb-2 mt-4 scroll-mt-24 text-xl font-semibold text-slate-900 dark:text-slate-100"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mb-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="mb-4 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300"
      {...props}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-7" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 border-l-4 border-primary/30 bg-slate-50 pl-6 pr-4 py-4 italic text-slate-700 dark:bg-slate-900/50 dark:text-slate-300"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => {
    // Extract code content and language from children
    if (typeof props.children === "object" && props.children !== null && "props" in props.children) {
      const codeProps = props.children.props as {
        className?: string;
        children?: string;
      };
      const language = codeProps.className?.replace("language-", "") || "text";
      const code = codeProps.children?.trim() || "";

      return <CodeBlock language={language}>{code}</CodeBlock>;
    }
    return (
      <pre className="my-6 overflow-x-auto rounded-lg bg-slate-900 p-4" {...props} />
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => {
    // Inline code
    if (typeof props.children === "string") {
      return (
        <code
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100"
          {...props}
        />
      );
    }
    return <code {...props} />;
  },
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 overflow-x-auto">
      <table
        className="w-full border-collapse text-sm text-slate-700 dark:text-slate-300"
        {...props}
      />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="border border-slate-300 bg-slate-100 px-4 py-2 text-left font-semibold dark:border-slate-700 dark:bg-slate-800"
      {...props}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="border border-slate-300 px-4 py-2 dark:border-slate-700"
      {...props}
    />
  ),
  hr: () => <hr className="my-8 border-slate-200 dark:border-slate-800" />,
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img className="my-6 rounded-lg" {...props} />
  ),
};
