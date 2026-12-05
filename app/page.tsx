import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import CaixaScroll3D from "@/components/CaixaScroll3D";
import FeatureStrip from "@/components/FeatureStrip";
import HeroCarousel from "@/components/HeroCarousel";
import ProductGrid from "@/components/ProductGrid";
import { getCategorias, getLojas, getProdutos } from "@/lib/sanity-client";
import { storeDetails, whatsappUrl } from "@/lib/whatsapp";
import type { StoreName } from "@/lib/sanity-client";

export const revalidate = 60;
export const dynamic = "force-dynamic";

export default async function Home() {
  const [allProducts, stores, categories] = await Promise.all([getProdutos(), getLojas(), getCategorias()]);
  const products = allProducts.filter((product) => product.destaque);
  const storePhones = Object.fromEntries(stores.map((store) => [store.unidade, store.whatsapp]));
  const storeNames = Object.keys(storeDetails) as StoreName[];

  return <main id="inicio">
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-dourado/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-16">
        <div>
          <p className="rotulo">Artesanato em Minas Gerais</p>
          <h1 className="mt-6 font-titulo text-[2.75rem] leading-[1.05] text-tinta sm:text-6xl lg:text-[4.25rem]">Caixas e peças em MDF com <em className="font-normal italic text-vermelho-profundo">acabamento</em> de presente.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-tinta/65">Conheça nosso catálogo e encontre peças especiais para presentear, decorar e valorizar a sua marca.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/catalogo" className="botao-primario">Explorar catálogo <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/corte-a-laser" className="botao-secundario">Corte a laser</Link>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-tinta/10 pt-6">
            <div><dt className="text-xs uppercase tracking-[0.14em] text-tinta/50">Lojas</dt><dd className="mt-1 font-titulo text-2xl sm:text-3xl text-tinta">2</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.14em] text-tinta/50">Peças</dt><dd className="mt-1 font-titulo text-2xl sm:text-3xl italic text-tinta">sob medida</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.14em] text-tinta/50">Gravação</dt><dd className="mt-1 font-titulo text-2xl sm:text-3xl italic text-tinta">a laser</dd></div>
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-3 -z-0 hidden rounded-[2.4rem] border border-ouro/30 lg:block" aria-hidden="true" />
          <HeroCarousel />
        </div>
      </div>
    </section>

    <FeatureStrip />

    <CaixaScroll3D />

    {categories.length > 0 && <section aria-labelledby="categorias" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="rotulo">Coleções</p><h2 id="categorias" className="mt-3 font-titulo text-3xl text-tinta sm:text-4xl">Explore por categoria</h2></div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">{categories.map((category) => <Link key={category.slug} href={`/categoria/${category.slug}`} className="rounded-full border border-tinta/15 bg-white px-5 py-2.5 text-sm font-medium text-tinta transition-all hover:-translate-y-0.5 hover:border-ouro hover:shadow-suave">{category.nome}</Link>)}</div>
    </section>}

    <section aria-labelledby="destaques" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="rotulo">Seleção da loja</p><h2 id="destaques" className="mt-3 font-titulo text-3xl text-tinta sm:text-4xl">Produtos em destaque</h2></div>
        <Link href="/catalogo" className="link-sublinhado w-fit">Ver todo o catálogo <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
      <ProductGrid products={products} storePhones={storePhones} />
    </section>

    <section aria-labelledby="laser" className="px-4 lg:px-6">
      <div className="mx-auto grid max-w-[88rem] overflow-hidden rounded-[2rem] bg-tinta text-marfim lg:grid-cols-2">
        <div className="relative min-h-[18rem] lg:min-h-[28rem]"><Image src="/images/Caixas_de_MDF.jpeg" alt="Caixas de MDF prontas para personalização" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-90" /></div>
        <div className="flex flex-col justify-center px-8 py-14 sm:px-14">
          <p className="rotulo text-dourado before:bg-dourado/70">Personalização</p>
          <h2 id="laser" className="mt-4 font-titulo text-3xl leading-tight sm:text-[2.6rem]">Seu nome, sua data, sua marca gravados com precisão.</h2>
          <p className="mt-5 max-w-md leading-7 text-marfim/70">Fazemos corte e gravação a laser em MDF para lembrancinhas, brindes corporativos e peças decorativas sob medida.</p>
          <Link href="/corte-a-laser" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-marfim px-6 py-3.5 text-sm font-semibold text-tinta transition-transform hover:-translate-y-0.5">Conhecer o corte a laser <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section aria-labelledby="lojas" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="text-center"><p className="rotulo">Visite-nos</p><h2 id="lojas" className="mt-3 font-titulo text-3xl text-tinta sm:text-4xl">Duas lojas perto de você</h2></div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        {storeNames.map((store) => <div key={store} className="flex flex-col rounded-3xl border border-tinta/10 bg-white p-7 shadow-suave">
          <p className="font-titulo text-2xl text-tinta">{store}</p>
          <p className="mt-3 flex gap-2 text-sm leading-6 text-tinta/60"><MapPin size={16} className="mt-1 shrink-0 text-ouro" aria-hidden="true" />{storeDetails[store].address}</p>
          <div className="mt-6 flex flex-wrap gap-3 pt-1">
            <a href={whatsappUrl(storePhones[store] ?? storeDetails[store].phone)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            <Link href="/unidades" className="botao-secundario py-3">Como chegar</Link>
          </div>
        </div>)}
      </div>
    </section>
  </main>;
}
