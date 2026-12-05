import Image from "next/image";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import StoreAvailabilityBadge from "@/components/StoreAvailabilityBadge";
import FavoriteButton from "@/components/FavoriteButton";
import { urlForImage } from "@/lib/sanity-image";
import type { Produto, StoreName } from "@/lib/sanity-client";

type ProductCardProps = { product: Produto; storePhones: Partial<Record<StoreName, string>> };

const formatPrice = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function ProductCard({ product, storePhones }: ProductCardProps) {
  const image = product.imagens?.[0] ? urlForImage(product.imagens[0]).url() : undefined;
  const secondImage = product.imagens?.[1] ? urlForImage(product.imagens[1]).url() : undefined;
  const stores = product.unidadesDisponiveis ?? [];
  const href = `/produto/${product.slug}`;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-areia">
        <Link href={href} aria-label={`Ver detalhes de ${product.nome}`} className="absolute inset-0 z-[1]" />
        {image ? <>
          <Image src={image} alt={product.nome} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${secondImage ? "group-hover:opacity-0" : ""}`} />
          {secondImage && <Image src={secondImage} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none" />}
        </> : <div className="flex h-full flex-col items-center justify-center gap-2 text-tinta/45"><ImageIcon size={30} strokeWidth={1.3} aria-hidden="true" /><span className="text-xs font-medium uppercase tracking-[0.16em]">Foto em breve</span></div>}
        <div className="absolute right-3 top-3 z-[2]"><FavoriteButton product={product} compact /></div>
        {product.disponivel === false && <span className="absolute left-3 top-3 z-[2] rounded-full bg-marfim/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-tinta/70 backdrop-blur">Indisponível</span>}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ouro">{product.categoria?.nome ?? "Artesanato"}</p>
          {product.sku && <p className="shrink-0 text-[0.7rem] text-tinta/45">Cód. {product.sku}</p>}
        </div>
        <h2 className="mt-1.5 font-titulo text-xl leading-snug text-tinta"><Link href={href} className="transition-colors hover:text-vermelho-profundo">{product.nome}</Link></h2>
        {product.preco != null && <p className="mt-1.5 text-[0.95rem] font-medium text-tinta/80">{formatPrice(product.preco)}</p>}
        {stores.length > 0 && <div className="mt-auto pt-4"><StoreAvailabilityBadge stores={stores} storePhones={storePhones} productName={product.nome} productSku={product.sku} /></div>}
      </div>
    </article>
  );
}
