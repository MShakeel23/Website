import React from "react";
import { cn } from "@/utils/cn";
import type { ProductSpec } from "@/types/product";

export interface SpecTableProps {
  specs: ProductSpec[];
  title?: string;
  className?: string;
}

export function SpecTable({ specs, title = "Technical Specifications", className }: SpecTableProps) {
  if (!specs || specs.length === 0) return null;

  return (
    <div className={cn("rounded-xl border border-steel-700 bg-steel-900 overflow-hidden", className)}>
      {title && (
        <div className="border-b border-steel-700 bg-steel-800/50 px-5 py-3">
          <h3 className="font-heading text-sm font-bold text-white">{title}</h3>
        </div>
      )}
      <table className="w-full text-sm" aria-label={title}>
        <thead className="sr-only">
          <tr>
            <th scope="col">Specification</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-steel-800">
          {specs.map((spec, index) => (
            <tr
              key={`${spec.label}-${index}`}
              className="transition-colors hover:bg-steel-800/30"
            >
              <td className="w-1/2 px-5 py-3 font-medium text-steel-400">
                {spec.label}
              </td>
              <td className="w-1/2 px-5 py-3 text-steel-100">
                {spec.value}
                {spec.unit && (
                  <span className="ml-1 text-xs text-steel-500">
                    {spec.unit}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
