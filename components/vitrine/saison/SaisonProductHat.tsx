"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "./NoelImage";

/**
 * Bonnet de Père Noël posé dans le coin haut d'une photo d'article (parent `relative`).
 * Décoratif, non interactif, uniquement pendant Noël.
 */
export function SaisonProductHat({ size = "md", className = "right-1" }: { size?: "md" | "lg"; className?: string }) {
  const saison = useSaison();
  if (saison !== "noel") return null;
  const dim = size === "lg" ? "w-24 md:w-32" : "w-14 md:w-[72px]";
  return (
    <span aria-hidden data-saison-hat className={`pointer-events-none absolute top-1 z-[2] rotate-[14deg] ${className}`}>
      <NoelImage nom="bonnet" className={`${dim} h-auto drop-shadow-md`} sizes={size === "lg" ? "128px" : "72px"} />
    </span>
  );
}
