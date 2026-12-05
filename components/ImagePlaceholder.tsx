import Image, { type StaticImageData } from "next/image";
import { ImageIcon } from "lucide-react";

type ImagePlaceholderProps = {
  image?: string | StaticImageData;
  alt?: string;
  text?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ImagePlaceholder({
  image,
  alt = "Imagem ilustrativa de produto ou ambiente da Rei das Caixas",
  text = "Foto em breve",
  className = "",
  sizes = "100vw",
  priority = false,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative flex ${/(^|\s)aspect-/.test(className) ? "" : "aspect-[4/3]"} w-full items-center justify-center overflow-hidden rounded-2xl bg-areia ${className}`}
    >
      {image ? (
        <Image src={image} alt={alt} fill className="object-cover transition-transform duration-300" sizes={sizes} priority={priority} />
      ) : (
        <div role="img" aria-label={`${alt}: ${text}`} className="flex flex-col items-center gap-3 px-4 text-center text-tinta/45">
          <ImageIcon aria-hidden="true" className="h-9 w-9" strokeWidth={1.3} />
          <span className="text-xs font-medium uppercase tracking-[0.16em]">{text}</span>
        </div>
      )}
    </div>
  );
}
