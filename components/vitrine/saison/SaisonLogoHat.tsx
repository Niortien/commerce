"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "./NoelImage";

/** Bonnet de Père Noël posé sur le logo. À placer dans un parent `relative` autour du logo. */
export function SaisonLogoHat({ className = "" }: { className?: string }) {
  const saison = useSaison();
  if (saison !== "noel") return null;
  return (
    <span aria-hidden className={`pointer-events-none absolute -left-3 -top-3 z-10 -rotate-[18deg] ${className}`}>
      <NoelImage nom="bonnet" className="h-auto w-9 drop-shadow" sizes="48px" />
    </span>
  );
}

/**
 * Bonnet posé sur la première lettre d'un titre (parent `relative`, texte aligné à gauche).
 * Taille en `em` : il suit la taille du titre, même le très grand nom de la boutique sur son enseigne.
 */
export function SaisonTitreBonnet() {
  const saison = useSaison();
  if (saison !== "noel") return null;
  return (
    <span aria-hidden className="pointer-events-none absolute -left-[0.28em] -top-[0.42em] z-10 block w-[0.95em] -rotate-[20deg]">
      <NoelImage nom="bonnet" className="h-auto w-full drop-shadow-md" sizes="96px" />
    </span>
  );
}
