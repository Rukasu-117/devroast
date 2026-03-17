import type { HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const cardVariants = tv({
  base: "flex flex-col gap-3 border border-border-subtle bg-surface p-5",
  variants: {
    size: {
      default: "w-full",
      compact: "gap-2 p-4",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type CardProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants>;
export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;
export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;
export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export function Card({ className, size, ...props }: CardProps) {
  return <div className={cardVariants({ className, size })} {...props} />;
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`} {...props} />
  );
}

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      className={`font-mono text-[13px] text-text-primary ${className ?? ""}`}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      className={`text-xs leading-6 text-text-muted ${className ?? ""}`}
      {...props}
    />
  );
}
