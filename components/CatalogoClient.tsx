"use client";

import { useMemo, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import StoreFilter from "@/components/StoreFilter";
import type { Produto, StoreName } from "@/lib/sanity-client";

type SortOption = "recent" | "name-asc" | "name-desc" | "price-asc" | "price-desc";

const sortLabels: Record<SortOption, string> = {
  recent: "Mais recentes",
  "name-asc": "Nome: A–Z",
  "name-desc": "Nome: Z–A",
  "price-asc": "Menor preço",
  "price-desc": "Maior preço",
};

const comparePrices = (a: Produto, b: Produto, direction: 1 | -1) => {
  if (a.preco == null && b.preco == null) return 0;
  if (a.preco == null) return 1;
  if (b.preco == null) return -1;
  return (a.preco - b.preco) * direction;
};

function EmptyCatalogState({ onClear, storePhones }: { onClear: () => void; storePhones: Partial<Record<StoreName, string>> }) {
  const phone = Object.values(storePhones).find(Boolean);
  const whatsappHref = phone ? `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent("Olá! Gostaria de ajuda para encontrar uma peça no catálogo.")}` : undefined;

  return <div className="rounded-3xl border border-dashed border-tinta/15 px-6 py-16 text-center"><h2 className="font-titulo text-3xl text-tinta">Não encontramos essa peça.</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-tinta/60">Tente remover alguns filtros ou fale diretamente com uma de nossas lojas.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><button type="button" onClick={onClear} className="botao-secundario">Limpar filtros</button>{whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-md"><MessageCircle size={17} aria-hidden="true" /> Perguntar no WhatsApp</a>}</div></div>;
}

export default function CatalogoClient({ products, categories, storePhones }: { products: Produto[]; categories: { slug: string; nome: string }[]; storePhones: Partial<Record<StoreName, string>> }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [store, setStore] = useState("");
  const [sort, setSort] = useState<SortOption>("recent");
  const filtered = useMemo(() => products.map((product, index) => ({ product, index })).filter(({ product }) => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return product.nome.toLocaleLowerCase().includes(normalizedSearch) && (!category || product.categoria?.slug === category) && (!store || product.unidadesDisponiveis?.includes(store as StoreName));
  }).sort((a, b) => {
    if (sort === "name-asc" || sort === "name-desc") return a.product.nome.localeCompare(b.product.nome, "pt-BR") * (sort === "name-asc" ? 1 : -1) || a.index - b.index;
    if (sort === "price-asc" || sort === "price-desc") return comparePrices(a.product, b.product, sort === "price-asc" ? 1 : -1) || a.index - b.index;
    return (b.product._createdAt ? Date.parse(b.product._createdAt) : 0) - (a.product._createdAt ? Date.parse(a.product._createdAt) : 0) || a.index - b.index;
  }).map(({ product }) => product), [products, search, category, store, sort]);
  const hasFilters = Boolean(search.trim() || category || store);
  const categoryName = categories.find((item) => item.slug === category)?.nome;
  const clearFilters = () => { setSearch(""); setCategory(""); setStore(""); setSort("recent"); };
  const chip = "inline-flex items-center gap-1.5 rounded-full bg-areia px-3 py-1.5 text-xs font-semibold text-tinta transition-colors hover:bg-tinta hover:text-marfim";
  return <>
    <div className="sticky top-[4.25rem] z-30 -mx-6 border-b border-tinta/10 bg-marfim/90 px-6 py-5 backdrop-blur-md lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-10 lg:backdrop-blur-none">
      <div className="flex flex-col gap-3 sm:flex-row"><SearchBar value={search} onChange={setSearch} /><StoreFilter value={store} onChange={setStore} /></div>
      <div className="mt-4"><CategoryFilter value={category} categories={categories} onChange={setCategory} /></div>
    </div>
    <div className="mb-10 mt-6 flex flex-col gap-4 border-b border-tinta/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-2 text-sm text-tinta/60" aria-live="polite"><span className="font-semibold text-tinta">{filtered.length}</span> {filtered.length === 1 ? "peça encontrada" : "peças encontradas"}</p>
        {categoryName && <button type="button" onClick={() => setCategory("")} className={chip}>{categoryName}<X size={13} aria-label="Remover filtro" /></button>}
        {store && <button type="button" onClick={() => setStore("")} className={chip}>{store}<X size={13} aria-label="Remover filtro" /></button>}
        {search.trim() && <button type="button" onClick={() => setSearch("")} className={chip}>“{search.trim()}”<X size={13} aria-label="Remover filtro" /></button>}
        {hasFilters && <button type="button" onClick={clearFilters} className="ml-1 text-xs font-semibold text-vermelho-profundo underline-offset-4 hover:underline">Limpar tudo</button>}
      </div>
      <label className="flex items-center gap-2 text-sm text-tinta/60"><span>Ordenar</span><select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="cursor-pointer rounded-full border border-tinta/15 bg-white px-4 py-2 font-medium text-tinta outline-none focus:border-ouro">{Object.entries(sortLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    </div>
    {filtered.length ? <ProductGrid products={filtered} storePhones={storePhones} /> : <EmptyCatalogState onClear={clearFilters} storePhones={storePhones} />}
  </>;
}
