import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import { capitalizeFirst } from "@/utils/format";

const VALID_CATEGORIES = [
  "drill-bits",
  "drill-pipes",
  "stabilizers",
  "reamers",
  "downhole-tools",
  "fishing-tools",
  "surface-equipment",
  "accessories",
];

function formatCategoryName(slug: string): string {
  return slug
    .split("-")
    .map((word) => capitalizeFirst(word))
    .join(" ");
}

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;

  if (!VALID_CATEGORIES.includes(category)) {
    return buildMetadata({
      title: "Category Not Found",
      description: "The requested product category was not found.",
      noIndex: true,
    });
  }

  const categoryName = formatCategoryName(category);

  return buildMetadata({
    title: `${categoryName} — Drilling Tools`,
    description: `Browse Tamdrill's catalog of industrial ${categoryName.toLowerCase()} for oil & gas, mining, and construction. API-certified products with full technical specifications. Request a quote.`,
    keywords: [
      `${categoryName.toLowerCase()} supplier`,
      `industrial ${categoryName.toLowerCase()} UAE`,
      `${categoryName.toLowerCase()} B2B`,
      "drilling equipment supplier",
      "API certified tools",
    ],
    canonicalPath: `/products/${category}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  if (!VALID_CATEGORIES.includes(category)) {
    notFound();
  }

  const categoryName = formatCategoryName(category);

  return (
    <>
      {/* Page Header */}
      <section
        aria-labelledby="category-heading"
        className="relative bg-steel-950 py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(220,38,38,0.08),transparent_50%)]"
        />
        <div className="container-site relative">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol
              role="list"
              className="flex items-center gap-2 text-sm text-steel-500"
            >
              <li>
                <Link href="/" className="hover:text-steel-300 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <span>/</span>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-steel-300 transition-colors"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <span>/</span>
              </li>
              <li>
                <span className="text-steel-300" aria-current="page">
                  {categoryName}
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="section-label">Product Category</span>
            <h1 id="category-heading" className="section-heading">
              {categoryName}
            </h1>
            <p className="section-subheading">
              Browse our catalog of industrial {categoryName.toLowerCase()}. All
              products are available with full technical specifications and can be
              configured to your project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid Placeholder */}
      <section aria-label="Product listings" className="py-12 lg:py-16">
        <div className="container-site">
          <div className="rounded-2xl border border-dashed border-steel-700 bg-steel-900/30 p-12 text-center">
            <p className="font-heading text-xl font-bold text-steel-400">
              Products Loading Soon
            </p>
            <p className="mt-2 text-sm text-steel-600">
              This catalog section is ready for backend product data.
              The Lead Engineer will attach Supabase queries here.
            </p>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary">
                Enquire About {categoryName}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
