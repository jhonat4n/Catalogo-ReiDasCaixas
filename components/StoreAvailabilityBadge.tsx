import { MessageCircle } from "lucide-react";
import type { StoreName } from "@/lib/sanity-client";

type StoreAvailabilityBadgeProps = {
  stores: StoreName[];
  storePhones: Partial<Record<StoreName, string>>;
  productName: string;
  productSku?: string;
  size?: "sm" | "lg";
};

const whatsappUrl = (phone: string, productName: string, productSku?: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Olá! Gostaria de saber sobre a disponibilidade do produto "${productName}${productSku ? ` (Cód. ${productSku})` : ""}".`,
  )}`;

export default function StoreAvailabilityBadge({ stores, storePhones, productName, productSku, size = "sm" }: StoreAvailabilityBadgeProps) {
  const large = size === "lg";
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Disponibilidade por loja">
      {!large && <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-tinta/45">Pedir em</span>}
      {stores.map((store) => {
        const phone = storePhones[store];
        const className = large
          ? "inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-suave transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevada"
          : "relative z-[2] inline-flex items-center gap-1.5 rounded-full border border-whatsapp/25 bg-whatsapp/5 px-3 py-1.5 text-xs font-semibold text-whatsapp transition-colors duration-200 hover:border-whatsapp hover:bg-whatsapp hover:text-white";

        return phone ? (
          <a key={store} href={whatsappUrl(phone, productName, productSku)} target="_blank" rel="noreferrer" title={`Falar com a unidade ${store} sobre ${productName}`} className={className}>
            <MessageCircle size={large ? 17 : 13} aria-hidden="true" />
            {large ? `Pedir na unidade ${store}` : store}
          </a>
        ) : (
          <span key={store} className={className}>{store}</span>
        );
      })}
    </div>
  );
}
