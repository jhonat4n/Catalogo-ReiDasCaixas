"use client";

import { useEffect, useRef, useState } from "react";

// Caixa de MDF em 3D feita só com CSS. Enquanto a seção rola, a tampa abre,
// o logo sobe de dentro da caixa e, no fim, a caixa "voa" para fora da tela.

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

const legendas = [
  { titulo: "Começa com uma placa de MDF", texto: "Escolhemos a madeira certa para cada peça." },
  { titulo: "Cortada e gravada a laser", texto: "Medidas exatas e acabamento que dá orgulho de presentear." },
  { titulo: "Pronta para o seu momento", texto: "Agora é só escolher a sua no catálogo." },
];

export default function CaixaScroll3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduzido(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    if (!section || !scene) return;

    const aplicar = (p: number) => {
      const abertura = reduzido ? 0.75 : ease(0.08, 0.42, p);
      const subida = reduzido ? 0.6 : ease(0.36, 0.6, p);
      const saida = reduzido ? 0 : ease(0.7, 0.97, p);
      const giro = reduzido ? -28 : -38 + p * 70;
      scene.style.setProperty("--abertura", String(abertura * 112));
      scene.style.setProperty("--subida", String(subida));
      scene.style.setProperty("--saida", String(saida));
      scene.style.setProperty("--giro", String(giro));
      const fases = reduzido ? [0, 0, 1] : [1 - ease(0.2, 0.25, p), ease(0.25, 0.3, p) * (1 - ease(0.48, 0.53, p)), ease(0.53, 0.58, p)];
      fases.forEach((opacidade, index) => scene.style.setProperty(`--legenda-${index}`, String(opacidade)));
    };

    if (reduzido) {
      aplicar(1);
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;
        aplicar(total > 0 ? clamp(-rect.top / total) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduzido]);

  return (
    <section ref={sectionRef} aria-label="Do MDF ao presente" className={reduzido ? "relative" : "relative h-[320vh]"}>
      <div ref={sceneRef} className={`caixa3d-cena ${reduzido ? "relative py-20" : "sticky top-0 h-[100svh]"} flex items-center overflow-hidden`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_55%,rgba(255,198,41,0.16),transparent_60%)]" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div className="relative z-10 grid min-h-[9rem] text-center lg:min-h-[14rem] lg:text-left">
            {legendas.map((legenda, index) => (
              <div key={legenda.titulo} className="col-start-1 row-start-1 transition-opacity duration-150" style={{ opacity: `var(--legenda-${index}, ${index === 0 ? 1 : 0})`, transform: `translateY(calc((1 - var(--legenda-${index}, ${index === 0 ? 1 : 0})) * 14px))` }}>
                <p className="rotulo justify-center lg:justify-start">0{index + 1} — Do MDF ao presente</p>
                <h2 className="mt-4 font-titulo text-3xl leading-tight text-tinta sm:text-5xl">{legenda.titulo}</h2>
                <p className="mx-auto mt-4 max-w-md leading-7 text-tinta/60 lg:mx-0">{legenda.texto}</p>
              </div>
            ))}
          </div>
          <div className="caixa3d-palco" aria-hidden="true">
            <div className="caixa3d-sombra" />
            <div className="caixa3d-voo">
              <div className="caixa3d-caixa">
                <div className="caixa3d-face mdf caixa3d-fundo" />
                <div className="caixa3d-face mdf mdf-interno caixa3d-in-fundo" />
                <div className="caixa3d-face mdf junta caixa3d-tras" />
                <div className="caixa3d-face mdf junta junta-desloc caixa3d-esquerda" />
                <div className="caixa3d-face mdf junta junta-desloc caixa3d-direita" />
                <div className="caixa3d-face mdf mdf-interno caixa3d-in-tras" />
                <div className="caixa3d-face mdf mdf-interno caixa3d-in-esquerda" />
                <div className="caixa3d-face mdf mdf-interno caixa3d-in-direita" />
                <div className="caixa3d-face mdf mdf-interno caixa3d-in-frente" />
                <div className="caixa3d-face mdf junta caixa3d-frente">
                  <span className="caixa3d-gravura">Rei das Caixas</span>
                </div>
                <div className="borda-laser caixa3d-borda-frente" />
                <div className="borda-laser caixa3d-borda-tras" />
                <div className="borda-laser caixa3d-borda-esquerda" />
                <div className="borda-laser caixa3d-borda-direita" />
                <div className="caixa3d-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/Logo.png" alt="" />
                </div>
                <div className="caixa3d-tampa">
                  <div className="caixa3d-face mdf mdf-interno caixa3d-tampa-baixo" />
                  <div className="caixa3d-face mdf caixa3d-tampa-topo">
                    <svg className="caixa3d-coroa" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"><path d="M8 38 4 12l15 12 13-18 13 18 15-12-4 26Z" /><path d="M8 44h48" /><circle cx="4" cy="11" r="2.5" /><circle cx="32" cy="5" r="2.5" /><circle cx="60" cy="11" r="2.5" /></svg>
                  </div>
                  <div className="caixa3d-face mdf caixa3d-tampa-tras" />
                  <div className="caixa3d-face mdf junta caixa3d-tampa-frente" />
                  <div className="caixa3d-face mdf junta junta-desloc caixa3d-tampa-esquerda" />
                  <div className="caixa3d-face mdf junta junta-desloc caixa3d-tampa-direita" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
