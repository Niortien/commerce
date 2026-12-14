"use client";

import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { ChapeauFete } from "./SaisonArt";
import { SaisonImage } from "./SaisonImage";

/**
 * Chapeaux de saison : bonnet de Père Noël à Noël, chapeau pointu de fête au Nouvel An, rien le reste de l'année.
 * Toujours décoratifs (aria-hidden, jamais cliquables), posés en absolu dans un parent `relative`.
 */

/** Sur un logo, dans son coin haut gauche. */
export function SaisonLogoChapeau({ className }: { className?: string }) {
  const saison = useSaison();
  if (saison === "noel") {
    return (
      <span aria-hidden className={cn("pointer-events-none absolute -left-3 -top-3 z-10 -rotate-[18deg]", className)}>
        <SaisonImage nom="bonnet" className="h-auto w-9 drop-shadow" sizes="48px" />
      </span>
    );
  }
  if (saison === "nouvel-an") {
    return (
      <span aria-hidden className={cn("pointer-events-none absolute -left-2 -top-3 z-10 -rotate-[22deg]", className)}>
        <ChapeauFete className="h-auto w-6 drop-shadow" />
      </span>
    );
  }
  return null;
}

/**
 * Sur la première lettre d'un titre (texte aligné à gauche). Taille en `em` : il suit la taille du titre,
 * d'un intertitre au très grand nom d'une boutique sur son enseigne.
 */
export function SaisonTitreChapeau() {
  const saison = useSaison();
  if (saison === "noel") {
    return (
      <span aria-hidden className="pointer-events-none absolute -left-[0.28em] -top-[0.42em] z-10 block w-[0.95em] -rotate-[20deg]">
        <SaisonImage nom="bonnet" className="h-auto w-full drop-shadow-md" sizes="96px" />
      </span>
    );
  }
  if (saison === "nouvel-an") {
    return (
      <span aria-hidden className="pointer-events-none absolute -left-[0.12em] -top-[0.5em] z-10 block w-[0.6em] -rotate-[22deg]">
        <ChapeauFete className="h-auto w-full drop-shadow-md" />
      </span>
    );
  }
  return null;
}

/** Dans le coin haut droit de la photo d'un article. */
export function SaisonProduitChapeau() {
  const saison = useSaison();
  if (saison === "noel") {
    return (
      <span aria-hidden data-saison-hat className="pointer-events-none absolute right-1 top-1 z-[2] rotate-[14deg]">
        <SaisonImage nom="bonnet" className="h-auto w-14 drop-shadow-md md:w-[72px]" sizes="72px" />
      </span>
    );
  }
  if (saison === "nouvel-an") {
    return (
      <span aria-hidden data-saison-hat className="pointer-events-none absolute right-2 top-1.5 z-[2] rotate-[16deg]">
        <ChapeauFete className="h-auto w-8 drop-shadow-md md:w-10" />
      </span>
    );
  }
  return null;
}
