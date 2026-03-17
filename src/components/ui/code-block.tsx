import type { HTMLAttributes } from "react";
import { type BundledLanguage, codeToTokens } from "shiki";
import { tv, type VariantProps } from "tailwind-variants";

export const codeBlockVariants = tv({
  base: "overflow-hidden border border-border-subtle bg-surface text-left",
  variants: {
    size: {
      default: "w-full",
      compact: "max-w-xl",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const codeBlockHeaderVariants = tv({
  base: "flex h-10 items-center gap-2 border-b border-border-subtle px-4",
});

export const codeBlockBodyVariants = tv({
  base: "flex min-h-[240px]",
});

export const codeBlockGutterVariants = tv({
  base: "flex w-12 shrink-0 flex-col items-end gap-2 border-r border-border-subtle bg-surface-muted px-3 py-4 font-mono text-xs leading-5 text-text-subtle",
});

export const codeBlockContentVariants = tv({
  base: "flex min-w-0 flex-1 flex-col gap-2 px-4 py-4 font-mono text-xs leading-5 text-text-secondary",
});

export const codeBlockLineVariants = tv({
  base: "min-h-5 whitespace-pre-wrap break-words",
});

export const codeBlockDotsVariants = tv({
  base: "flex items-center gap-2",
});

export type CodeBlockProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockVariants>;
export type CodeBlockHeaderProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockHeaderVariants>;
export type CodeBlockBodyProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockBodyVariants> & {
    code: string;
    lang: BundledLanguage;
    showLineNumbers?: boolean;
  };
export type CodeBlockDotsProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockDotsVariants>;
export type CodeBlockFileNameProps = HTMLAttributes<HTMLSpanElement>;
export type CodeBlockGutterProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockGutterVariants>;
export type CodeBlockLineNumbersProps = HTMLAttributes<HTMLDivElement> & {
  lineKeys: string[];
};
export type CodeBlockContentProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockContentVariants>;
export type CodeBlockLineProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof codeBlockLineVariants>;

export function CodeBlock({ className, size, ...props }: CodeBlockProps) {
  return <div className={codeBlockVariants({ className, size })} {...props} />;
}

export function CodeBlockHeader({ className, ...props }: CodeBlockHeaderProps) {
  return <div className={codeBlockHeaderVariants({ className })} {...props} />;
}

export function CodeBlockDots({ className, ...props }: CodeBlockDotsProps) {
  return (
    <div className={codeBlockDotsVariants({ className })} {...props}>
      <span aria-hidden="true" className="size-3 rounded-full bg-accent-red" />
      <span
        aria-hidden="true"
        className="size-3 rounded-full bg-accent-amber"
      />
      <span
        aria-hidden="true"
        className="size-3 rounded-full bg-accent-green"
      />
    </div>
  );
}

export function CodeBlockFileName({
  className,
  ...props
}: CodeBlockFileNameProps) {
  return (
    <span
      className={`font-mono text-xs text-text-subtle ${className ?? ""}`}
      {...props}
    />
  );
}

export async function CodeBlockBody({
  className,
  code,
  lang,
  showLineNumbers = true,
  ...props
}: CodeBlockBodyProps) {
  const { tokens } = await codeToTokens(code, {
    lang,
    theme: "vesper",
  });

  const lineKeys = createLineKeys(tokens);

  return (
    <div className={codeBlockBodyVariants({ className })} {...props}>
      {showLineNumbers ? (
        <CodeBlockGutter>
          <CodeBlockLineNumbers lineKeys={lineKeys} />
        </CodeBlockGutter>
      ) : null}

      <CodeBlockContent>
        {tokens.map((line, index) => (
          <CodeBlockLine key={lineKeys[index]}>
            {line.length === 0 ? " " : renderLine(line, lineKeys[index])}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </div>
  );
}

export function CodeBlockGutter({ className, ...props }: CodeBlockGutterProps) {
  return <div className={codeBlockGutterVariants({ className })} {...props} />;
}

export function CodeBlockLineNumbers({
  lineKeys,
  ...props
}: CodeBlockLineNumbersProps) {
  return (
    <div {...props}>
      {lineKeys.map((key, index) => (
        <div key={`line-number-${key}`}>{index + 1}</div>
      ))}
    </div>
  );
}

export function CodeBlockContent({
  className,
  ...props
}: CodeBlockContentProps) {
  return <div className={codeBlockContentVariants({ className })} {...props} />;
}

export function CodeBlockLine({ className, ...props }: CodeBlockLineProps) {
  return <div className={codeBlockLineVariants({ className })} {...props} />;
}

function renderLine(
  line: Awaited<ReturnType<typeof codeToTokens>>["tokens"][number],
  lineKey: string,
) {
  const tokenOccurrences = new Map<string, number>();

  return line.map((token) => {
    const tokenSignature = `${token.content}:${token.color ?? "default"}`;
    const occurrence = tokenOccurrences.get(tokenSignature) ?? 0;

    tokenOccurrences.set(tokenSignature, occurrence + 1);

    return (
      <span
        key={`${lineKey}-${tokenSignature}-${occurrence}`}
        style={{ color: token.color ?? undefined }}
      >
        {token.content}
      </span>
    );
  });
}

function createLineKeys(
  tokens: Awaited<ReturnType<typeof codeToTokens>>["tokens"],
) {
  const lineOccurrences = new Map<string, number>();

  return tokens.map((line) => {
    const signature =
      line
        .map((token) => `${token.content}:${token.color ?? "default"}`)
        .join("|") || "empty";
    const occurrence = lineOccurrences.get(signature) ?? 0;

    lineOccurrences.set(signature, occurrence + 1);

    return `${signature}-${occurrence}`;
  });
}
