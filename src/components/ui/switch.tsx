"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentPropsWithoutRef, HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const switchFieldVariants = tv({
  base: "inline-flex items-center gap-3",
});

export const switchVariants = tv({
  base: "group inline-flex h-[22px] w-10 shrink-0 rounded-full bg-border-subtle p-[3px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/40 data-[checked]:bg-accent-green disabled:cursor-not-allowed disabled:opacity-50",
});

export const switchThumbVariants = tv({
  base: "block size-4 rounded-full bg-text-muted transition-all duration-200 group-data-[checked]:translate-x-[18px] group-data-[checked]:bg-canvas",
});

export const switchLabelVariants = tv({
  base: "font-mono text-xs text-text-muted",
  variants: {
    tone: {
      default: "text-text-muted",
      success: "text-accent-green",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export type SwitchFieldProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof switchFieldVariants>;
export type SwitchProps = Omit<
  ComponentPropsWithoutRef<typeof BaseSwitch.Root>,
  "className"
> &
  VariantProps<typeof switchVariants> & {
    className?: string;
  };
export type SwitchThumbProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof switchThumbVariants>;
export type SwitchLabelProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof switchLabelVariants>;

export function SwitchField({ className, ...props }: SwitchFieldProps) {
  return <div className={switchFieldVariants({ className })} {...props} />;
}

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root className={switchVariants({ className })} {...props} />
  );
}

export function SwitchThumb({ className, ...props }: SwitchThumbProps) {
  return (
    <BaseSwitch.Thumb
      className={switchThumbVariants({ className })}
      {...props}
    />
  );
}

export function SwitchLabel({ className, tone, ...props }: SwitchLabelProps) {
  return (
    <span className={switchLabelVariants({ className, tone })} {...props} />
  );
}
