import React from "react";
import { cn } from "@/utils/cn";

type BadgeVariant = "default" | "brand" | "gold" | "success" | "warning" | "danger";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-steel-800 text-steel-300 border-steel-700",
  brand: "bg-brand-900/40 text-brand-400 border-brand-800",
  gold: "bg-gold-900/30 text-gold-400 border-gold-800",
  success: "bg-emerald-900/30 text-emerald-400 border-emerald-800",
  warning: "bg-amber-900/30 text-amber-400 border-amber-800",
  danger: "bg-red-900/30 text-red-400 border-red-800",
};

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
