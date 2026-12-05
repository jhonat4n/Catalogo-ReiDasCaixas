import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";
import type { Produto, StoreName } from "@/lib/sanity-client";

export default function ProductGrid({ products, storePhones }: { products: Produto[]; storePhones: Partial<Record<StoreName, string>> }) {
  if (!products.length) return <p className="rounded-3xl border border-dashed border-tinta/15 p-10 text-center text-tinta/60">Nenhum produto encontrado.</p>;
  return <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{products.map((product, index) => <ScrollReveal key={product._id} delay={(index % 3) * 70}><ProductCard product={product} storePhones={storePhones} /></ScrollReveal>)}</div>;
}
