import React from "react";
import { cn } from "@/utils/cn";

export interface SectionHeaderProps {
  label?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  headingId?: string;
  className?: string;
}

export function SectionHeader({
  label,
  heading,
  subheading,
  align = "left",
  headingId,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {label && <span className="section-label">{label}</span>}
      <h2
        id={headingId}
        className={cn("section-heading", label && "mt-2")}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={cn(
            "section-subheading",
            align === "center" && "mx-auto"
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
