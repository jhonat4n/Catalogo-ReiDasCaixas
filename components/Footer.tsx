import Image from "next/image";
import { createLucideIcon, MapPin, MessageCircle } from "lucide-react";

const Instagram = createLucideIcon("instagram", [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "ig-rect" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "ig-circle" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "ig-dot" }],
]);

const currentYear = 2026;
const links = [["Início", "/"], ["Catálogo", "/catalogo"], ["Corte a Laser", "/corte-a-laser"], ["Galeria", "/galeria"], ["Sobre", "/sobre"], ["Unidades", "/unidades"], ["FAQ", "/faq"], ["Contato", "/contato"], ["Avalie", "/avaliar"]];
const stores = [{ name: "Eldorado", address: "Av. João César de Oliveira, 2660 — Contagem/MG", phone: "31 99440-0481" }, { name: "BH Centro", address: "R. São Paulo, 656 — Belo Horizonte/MG", phone: "31 98223-9878" }];

export default function Footer() {
  return <footer className="relative overflow-hidden bg-tinta px-6 pb-10 pt-16 text-marfim lg:px-10">
    <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-dourado/10 blur-3xl" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl">
      <div className="grid gap-12 border-b border-marfim/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="inline-flex rounded-2xl bg-marfim p-3"><Image src="/images/Logo.png" alt="Rei das Caixas" width={120} height={52} className="h-11 w-auto object-contain" /></div>
          <p className="mt-6 max-w-sm font-titulo text-2xl leading-snug text-marfim">Artesanato em MDF feito para presentear, decorar e marcar momentos.</p>
          <a href="https://instagram.com/rei_das_caixas" target="_blank" rel="noopener noreferrer" aria-label="Acessar Instagram da Rei das Caixas" className="mt-6 inline-flex items-center gap-2 text-sm text-marfim/70 transition-colors hover:text-dourado"><Instagram size={16} aria-hidden="true" /> @rei_das_caixas</a>
        </div>
        <div>
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-rotulo text-dourado/90">Nossas lojas</h2>
          <div className="mt-5 space-y-6">{stores.map((store) => <div key={store.name} className="text-sm text-marfim/65"><p className="font-titulo text-lg text-marfim">{store.name}</p><p className="mt-1 flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />{store.address}</p><a href={`https://wa.me/${store.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-marfim/85 transition-colors hover:text-dourado"><MessageCircle size={15} aria-hidden="true" /> {store.phone}</a></div>)}</div>
        </div>
        <div>
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-rotulo text-dourado/90">Navegue</h2>
          <nav className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-marfim/65">{links.map(([label, href]) => <a key={href} href={href} className="transition-colors hover:text-marfim">{label}</a>)}</nav>
        </div>
      </div>
      <div className="flex flex-col gap-2 pt-6 text-xs text-marfim/40 sm:flex-row sm:justify-between"><p>© {currentYear} Rei das Caixas Artesanato. Todos os direitos reservados.</p><p>Contagem · Belo Horizonte — MG</p></div>
    </div>
  </footer>;
}
