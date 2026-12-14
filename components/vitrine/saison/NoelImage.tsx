import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { NOEL_IMAGES, type NoelImageNom } from "./noelImages";

interface NoelImageProps {
  nom: NoelImageNom;
  /** Taille d'affichage (ex. `h-16 w-auto`) : le ratio du fichier est conservé. */
  className?: string;
  style?: CSSProperties;
  /** Largeur affichée maximale, pour choisir la bonne variante du srcset. */
  sizes?: string;
  priority?: boolean;
}

/** Illustration de Noël purement décorative : texte alternatif vide, jamais cliquable ni sélectionnable. */
export function NoelImage({ nom, className, style, sizes = "160px", priority = false }: NoelImageProps) {
  const img = NOEL_IMAGES[nom];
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
