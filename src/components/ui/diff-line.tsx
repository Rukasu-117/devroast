import type { HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const diffLineVariants = tv({
  base: "font-mono flex w-full items-center gap-2 px-4 py-2 text-[13px]",
  variants: {
    variant: {
      added: "bg-diff-added text-text-primary",
      removed: "bg-diff-removed text-text-muted",
      context: "bg-transparent text-text-muted",
    },
  },
  defaultVariants: {
    variant: "context",
  },
});

export const diffLinePrefixVariants = tv({
  base: "w-3 shrink-0 text-left",
  variants: {
    variant: {
      added: "text-accent-green",
      removed: "text-accent-red",
      context: "text-text-subtle",
    },
  },
  defaultVariants: {
    variant: "context",
  },
});

export const diffLineContentVariants = tv({
  base: "min-w-0 flex-1 truncate",
});

export type DiffLineProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof diffLineVariants>;
export type DiffLinePrefixProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof diffLinePrefixVariants>;
export type DiffLineContentProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof diffLineContentVariants>;

export function DiffLine({
  children,
  className,
  variant,
  ...props
}: DiffLineProps) {
  return (
    <div className={diffLineVariants({ className, variant })} {...props}>
      {children}
    </div>
  );
}

export function DiffLinePrefix({
  children,
  className,
  variant,
  ...props
}: DiffLinePrefixProps) {
  return (
    <span
      aria-hidden="true"
      className={diffLinePrefixVariants({ className, variant })}
      {...props}
    >
      {children ?? getDefaultPrefix(variant)}
    </span>
  );
}

export function DiffLineContent({ className, ...props }: DiffLineContentProps) {
  return <span className={diffLineContentVariants({ className })} {...props} />;
}

function getDefaultPrefix(variant: DiffLineProps["variant"]) {
  if (variant === "added") {
    return "+";
  }

  if (variant === "removed") {
    return "-";
  }

  return " ";
}
