"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [["Início", "/"], ["Catálogo", "/catalogo"], ["Corte a Laser", "/corte-a-laser"], ["Galeria", "/galeria"], ["Sobre", "/sobre"], ["Unidades", "/unidades"], ["FAQ", "/faq"], ["Contato", "/contato"], ["Avalie", "/avaliar"]];
const stores = [{ name: "Eldorado", address: "Av. João César de Oliveira, 2660 — Contagem/MG", phone: "31 99440-0481" }, { name: "BH Centro", address: "R. São Paulo, 656 — Belo Horizonte/MG", phone: "31 98223-9878" }];
const whatsappUrl = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!whatsappOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setWhatsappOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [whatsappOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return <>
    <div className="bg-tinta px-6 py-2 text-center text-[0.7rem] font-medium uppercase tracking-[0.18em] text-marfim/80">
      Duas lojas em Contagem e BH<span className="hidden sm:inline"> <span className="mx-2 text-dourado" aria-hidden="true">✦</span> Orçamentos pelo WhatsApp</span>
    </div>
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? "border-tinta/10 bg-marfim/90 shadow-suave backdrop-blur-md" : "border-transparent bg-marfim"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3 lg:px-10">
        <a href="/" aria-label="Rei das Caixas - início" className="shrink-0"><Image src="/images/Logo.png" alt="Rei das Caixas" width={132} height={58} className={`w-auto object-contain transition-all duration-300 ${scrolled ? "h-10" : "h-12"}`} priority /></a>
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Navegação principal">
          {links.map(([label, href]) => <a key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={`relative py-1 text-[0.82rem] font-medium tracking-wide transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-ouro after:transition-transform after:duration-300 ${isActive(href) ? "text-tinta after:scale-x-100" : "text-tinta/65 after:scale-x-0 hover:text-tinta hover:after:scale-x-100"}`}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setWhatsappOpen(true)} className="hidden items-center gap-2 rounded-full border border-tinta/15 px-5 py-2.5 text-sm font-semibold text-tinta transition-colors hover:border-tinta hover:bg-tinta hover:text-marfim md:flex"><MessageCircle size={17} aria-hidden="true" /> Fale conosco</button>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="rounded-full p-2.5 text-tinta transition-colors hover:bg-areia xl:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <div className="border-t border-tinta/10 bg-marfim px-6 pb-6 pt-2 xl:hidden">
        <nav className="flex flex-col" aria-label="Navegação mobile">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={isActive(href) ? "page" : undefined} className={`flex items-center justify-between border-b border-tinta/10 py-3.5 font-titulo text-xl ${isActive(href) ? "text-vermelho-profundo" : "text-tinta"}`}>{label}<span className="text-sm text-ouro" aria-hidden="true">→</span></a>)}
          <button type="button" onClick={() => { setMenuOpen(false); setWhatsappOpen(true); }} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 font-semibold text-white"><MessageCircle size={18} aria-hidden="true" /> Falar pelo WhatsApp</button>
        </nav>
      </div>}
    </header>
    {whatsappOpen && <div className="fixed inset-0 z-[70] flex items-start justify-center bg-tinta/50 px-5 pt-24 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="whatsapp-dialog-title" onClick={() => setWhatsappOpen(false)}>
      <div className="w-full max-w-md rounded-3xl bg-marfim p-7 shadow-elevada" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div><p className="rotulo">Atendimento</p><h2 id="whatsapp-dialog-title" className="mt-2 font-titulo text-2xl text-tinta">Fale com uma loja</h2></div>
          <button type="button" onClick={() => setWhatsappOpen(false)} aria-label="Fechar" className="rounded-full p-2 text-tinta hover:bg-areia"><X size={20} /></button>
        </div>
        <div className="mt-6 grid gap-3">
          {stores.map((store) => <a key={store.name} href={whatsappUrl(store.phone)} target="_blank" rel="noreferrer" className="group rounded-2xl border border-tinta/10 bg-white p-5 transition-all hover:border-whatsapp/40 hover:shadow-suave">
            <div className="flex items-center justify-between"><p className="font-titulo text-lg text-tinta">{store.name}</p><span className="text-sm font-semibold text-whatsapp transition-transform group-hover:translate-x-0.5">Conversar →</span></div>
            <p className="mt-1 text-sm text-tinta/60">{store.address}</p>
            <p className="mt-2 text-sm font-medium text-tinta/80">{store.phone}</p>
          </a>)}
        </div>
      </div>
    </div>}
  </>;
}
