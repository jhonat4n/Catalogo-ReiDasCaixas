"use client";
export default function StoreFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="block sm:w-52"><span className="sr-only">Filtrar por loja</span><select value={value} onChange={(event) => onChange(event.target.value)} className="campo cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23241912%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1.1rem_center] bg-no-repeat pr-10"><option value="">Todas as lojas</option><option value="Eldorado">Loja Eldorado</option><option value="BH Centro">Loja BH Centro</option></select></label>;
}
