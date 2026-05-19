import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images.find((img) => img.isPrimary) ?? product.images[0];
  const href = `/products/${product.category}/${product.slug}`;

  return (
    <article
      className="card-product group flex flex-col"
      aria-label={product.name}
    >
      {/* Product Image */}
      <Link href={href} aria-label={`View ${product.name} details`} tabIndex={-1}>
        <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg bg-steel-800">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center"
              aria-hidden="true"
            >
              <svg
                className="h-12 w-12 text-steel-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
            </div>
          )}
        </div>
      </Link>

      {/* Badges */}
      <div className="mb-2 flex flex-wrap gap-1.5">
        {product.isFeatured && <Badge variant="gold">Featured</Badge>}
        <Badge variant={product.inStock ? "success" : "danger"}>
          {product.inStock ? "In Stock" : "Lead Order"}
        </Badge>
      </div>

      {/* Name & Description */}
      <Link href={href} className="group/link flex-1">
        <h3 className="font-heading text-base font-bold text-white transition-colors group-hover/link:text-brand-400">
          {product.name}
        </h3>
      </Link>
      <p className="mt-1 text-sm leading-relaxed text-steel-400 line-clamp-2">
        {product.shortDescription}
      </p>

      {/* Part Number */}
      {product.partNumber && (
        <p className="mt-2 text-xs text-steel-600">
          P/N:{" "}
          <span className="font-mono text-steel-400">{product.partNumber}</span>
        </p>
      )}

      {/* Footer CTA */}
      <div className="mt-4 flex items-center justify-between border-t border-steel-800 pt-4">
        <Link
          href={href}
          className="text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 inline-flex items-center gap-1"
          aria-label={`View specifications for ${product.name}`}
        >
          View Specs
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
        <Link
          href={`/contact?product=${product.slug}`}
          className="text-xs font-medium text-steel-400 transition-colors hover:text-white"
          aria-label={`Enquire about ${product.name}`}
        >
          Enquire
        </Link>
      </div>
    </article>
  );
}
