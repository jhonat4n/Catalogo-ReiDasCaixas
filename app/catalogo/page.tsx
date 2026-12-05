import CatalogoClient from "@/components/CatalogoClient";
import { getCategorias, getLojas, getProdutos } from "@/lib/sanity-client";

export const revalidate = 60;
export const dynamic = "force-dynamic";

export default async function CatalogoPage() {
  const [products, categories, stores] = await Promise.all([getProdutos(), getCategorias(), getLojas()]);
  const storePhones = Object.fromEntries(stores.map((store) => [store.unidade, store.whatsapp]));
  return <main>
    <section className="border-b border-tinta/10 bg-gradient-to-b from-areia/60 to-marfim">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-14 lg:px-10 lg:pt-20">
        <p className="rotulo">Catálogo</p>
        <h1 className="mt-4 max-w-3xl font-titulo text-4xl leading-[1.08] text-tinta sm:text-[3.5rem]">Encontre a peça <em className="font-normal italic text-vermelho-profundo">ideal</em> para o seu projeto.</h1>
        <p className="mt-5 max-w-xl leading-7 text-tinta/60">Filtre por categoria ou loja e peça pelo WhatsApp a unidade mais perto de você.</p>
      </div>
    </section>
    <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-10"><CatalogoClient products={products} categories={categories} storePhones={storePhones} /></div>
  </main>;
}
