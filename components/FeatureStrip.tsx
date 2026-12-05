import { Box, PenTool, Store, Zap } from "lucide-react";

const features = [
  { icon: Box, title: "Caixas em MDF", text: "Modelos para presentes, kits e organização." },
  { icon: PenTool, title: "Peças personalizadas", text: "Nomes, datas e a identidade da sua marca." },
  { icon: Zap, title: "Corte e gravação a laser", text: "Acabamento preciso em cada detalhe." },
  { icon: Store, title: "Retirada na loja", text: "Eldorado, em Contagem, e BH Centro." },
];

export default function FeatureStrip() {
  return <section aria-label="Diferenciais" className="border-y border-tinta/10 bg-tinta/10">
    <div className="mx-auto grid max-w-7xl gap-px sm:grid-cols-2 lg:grid-cols-4">
      {features.map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-4 bg-marfim px-6 py-7 lg:px-8">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-areia text-ouro"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
        <div><p className="font-titulo text-lg leading-tight text-tinta">{title}</p><p className="mt-1 text-sm leading-6 text-tinta/60">{text}</p></div>
      </div>)}
    </div>
  </section>;
}
