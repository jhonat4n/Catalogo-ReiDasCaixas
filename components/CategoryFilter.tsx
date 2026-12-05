"use client";
export default function CategoryFilter({ value, categories, onChange }: { value: string; categories: { slug: string; nome: string }[]; onChange: (value: string) => void }) {
  const options = [{ slug: "", nome: "Todas" }, ...categories];
  return <div role="group" aria-label="Filtrar por categoria" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">{options.map((category) => {
    const active = value === category.slug;
    return <button key={category.slug || "todas"} type="button" aria-pressed={active} onClick={() => onChange(category.slug)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all ${active ? "border-tinta bg-tinta text-marfim" : "border-tinta/15 bg-white text-tinta/75 hover:border-tinta/40 hover:text-tinta"}`}>{category.nome}</button>;
  })}</div>;
}
