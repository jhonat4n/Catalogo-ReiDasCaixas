"use client";
import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="relative block flex-1"><span className="sr-only">Buscar produto</span><Search size={17} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-tinta/40" aria-hidden="true" /><input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Buscar pelo nome da peça" className="campo pl-12" /></label>;
}
