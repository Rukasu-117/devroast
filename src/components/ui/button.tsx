import type { ButtonHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const buttonVariants = tv({
  base: "font-mono inline-flex items-center justify-center gap-2 whitespace-nowrap border border-transparent font-medium text-[13px] leading-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/40 active:translate-y-px",
  variants: {
    variant: {
      default:
        "bg-accent-green text-canvas hover:bg-accent-green-soft focus-visible:ring-accent-green/40",
      secondary:
        "bg-surface-elevated text-text-primary hover:bg-border-subtle focus-visible:ring-border-subtle/40",
      outline:
        "border-border-subtle bg-transparent text-text-primary hover:bg-surface-elevated focus-visible:ring-border-subtle/40",
      ghost:
        "bg-transparent text-text-primary hover:bg-surface-elevated focus-visible:ring-border-subtle/40",
    },
    size: {
      sm: "px-4 py-2 text-xs",
      default: "px-6 py-2.5",
      lg: "px-7 py-3 text-sm",
      icon: "size-10 px-0 py-0",
    },
    rounded: {
      none: "rounded-none",
      md: "rounded-md",
      full: "rounded-full",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
    rounded: "none",
  },
});

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  rounded,
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonVariants({ className, rounded, size, variant })}
      type={type}
      {...props}
    />
  );
}
