import React from "react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/types/product";

export interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = "No products found in this category.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-steel-700 bg-steel-900/30 p-8 text-center">
        <p className="text-sm text-steel-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul
      role="list"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="Product listing"
    >
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
