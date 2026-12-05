import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight, Ruler, Sparkles, Store } from "lucide-react";
import FavoriteButton from "@/components/FavoriteButton";
import ProductGallery from "@/components/ProductGallery";
import ShareButton from "@/components/ShareButton";
import StoreAvailabilityBadge from "@/components/StoreAvailabilityBadge";
import { getLojas, getProdutoBySlug } from "@/lib/sanity-client";
import { urlForImage } from "@/lib/sanity-image";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProdutoBySlug(params.slug);
  if (!product) return { title: "Produto não encontrado" };
  const description = product.descricao || `Conheça ${product.nome} no catálogo da Rei das Caixas Artesanato.`;
  return { title: product.nome, description, openGraph: { type: "website", title: product.nome, description, images: ["/images/Logo.png"] }, other: { "instagram:site": "@rei_das_caixas" } };
}

const formatPrice = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default async function ProdutoPage({ params }: { params: { slug: string } }) {
  const [product, stores] = await Promise.all([getProdutoBySlug(params.slug), getLojas()]);
  if (!product) notFound();
  const images = product.imagens ?? [];
  const availableStores = product.unidadesDisponiveis ?? [];
  const storePhones = Object.fromEntries(stores.map((store) => [store.unidade, store.whatsapp]));

  const galleryImages = images.map((image, index) => ({ url: urlForImage(image).url(), alt: `${product.nome} — imagem ${index + 1}` }));
  return <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
    <nav aria-label="Você está em" className="flex flex-wrap items-center gap-1.5 text-xs text-tinta/50">
      <Link href="/" className="hover:text-tinta">Início</Link><ChevronRight size={13} aria-hidden="true" />
      <Link href="/catalogo" className="hover:text-tinta">Catálogo</Link>
      {product.categoria && <><ChevronRight size={13} aria-hidden="true" /><Link href={`/categoria/${product.categoria.slug}`} className="hover:text-tinta">{product.categoria.nome}</Link></>}
      <ChevronRight size={13} aria-hidden="true" /><span className="text-tinta/80" aria-current="page">{product.nome}</span>
    </nav>
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <ProductGallery productName={product.nome} images={galleryImages} />
      <section className="lg:sticky lg:top-28 lg:self-start">
        <p className="rotulo">{product.categoria?.nome ?? "Artesanato"}</p>
        <h1 className="mt-4 font-titulo text-4xl leading-[1.1] text-tinta sm:text-5xl">{product.nome}</h1>
        {product.sku && <p className="mt-3 text-sm text-tinta/50">Código {product.sku}</p>}
        {product.preco != null && <p className="mt-6 font-titulo text-3xl text-tinta">{formatPrice(product.preco)}</p>}
        {product.descricao && <p className="mt-6 whitespace-pre-line border-t border-tinta/10 pt-6 leading-8 text-tinta/70">{product.descricao}</p>}
        <div className="mt-8 rounded-3xl border border-tinta/10 bg-white p-6 shadow-suave">
          <p className="flex items-center gap-2 text-sm font-semibold text-tinta"><Store size={16} className="text-ouro" aria-hidden="true" /> {availableStores.length ? "Disponível nas lojas" : "Consulte a disponibilidade"}</p>
          <p className="mt-1 text-sm text-tinta/55">Fale com a unidade pelo WhatsApp para confirmar estoque, medidas e personalização.</p>
          {availableStores.length > 0 && <div className="mt-5"><StoreAvailabilityBadge stores={availableStores} storePhones={storePhones} productName={product.nome} productSku={product.sku} size="lg" /></div>}
        </div>
        <div className="mt-5 flex flex-wrap gap-3"><FavoriteButton product={product} /><ShareButton title={product.nome} /></div>
        <ul className="mt-8 grid gap-3 text-sm text-tinta/60">
          <li className="flex items-center gap-3"><Sparkles size={16} className="text-ouro" aria-hidden="true" /> Personalização com gravação a laser sob consulta</li>
          <li className="flex items-center gap-3"><Ruler size={16} className="text-ouro" aria-hidden="true" /> Medidas e acabamentos confirmados no atendimento</li>
        </ul>
      </section>
    </div>
  </main>;
}
