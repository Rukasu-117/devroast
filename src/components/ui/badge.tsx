import type { HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const badgeVariants = tv({
  base: "font-mono inline-flex items-center gap-2 whitespace-nowrap text-xs",
  variants: {
    variant: {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
      muted: "text-text-muted",
    },
  },
  defaultVariants: {
    variant: "muted",
  },
});

export const badgeDotVariants = tv({
  base: "size-2 rounded-full",
  variants: {
    variant: {
      critical: "bg-accent-red",
      warning: "bg-accent-amber",
      good: "bg-accent-green",
      muted: "bg-text-muted",
    },
  },
  defaultVariants: {
    variant: "muted",
  },
});

export const badgeLabelVariants = tv({
  base: "inline-flex",
});

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;
export type BadgeDotProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeDotVariants>;
export type BadgeLabelProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeLabelVariants>;

export function Badge({ children, className, variant, ...props }: BadgeProps) {
  return (
    <span className={badgeVariants({ className, variant })} {...props}>
      {children}
    </span>
  );
}

export function BadgeDot({ className, variant, ...props }: BadgeDotProps) {
  return (
    <span
      aria-hidden="true"
      className={badgeDotVariants({ className, variant })}
      {...props}
    />
  );
}

export function BadgeLabel({ className, ...props }: BadgeLabelProps) {
  return <span className={badgeLabelVariants({ className })} {...props} />;
}

export function BadgeText(props: BadgeLabelProps) {
  return <BadgeLabel {...props} />;
}

export type BadgeTextProps = BadgeLabelProps;
