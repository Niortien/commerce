import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { SAISON_IMAGES, type SaisonImageNom } from "./saisonImages";

interface SaisonImageProps {
  nom: SaisonImageNom;
  /** Taille d'affichage (ex. `h-16 w-auto`) : le ratio du fichier est conservé. */
  className?: string;
  style?: CSSProperties;
  /** Largeur affichée maximale, pour choisir la bonne variante du srcset. */
  sizes?: string;
  priority?: boolean;
}

/** Illustration de fête purement décorative : texte alternatif vide, jamais cliquable ni sélectionnable. */
export function SaisonImage({ nom, className, style, sizes = "160px", priority = false }: SaisonImageProps) {
  const img = SAISON_IMAGES[nom];
  return (
    <Image
      src={img.src}
      width={img.width}
      height={img.height}
      alt=""
      aria-hidden
      draggable={false}
      sizes={sizes}
      priority={priority}
      className={cn("pointer-events-none select-none", className)}
      style={style}
    />
  );
}
