"use client";

import { useSaison } from "@/hooks/useSaison";
import { SaisonArtifice } from "@/components/common/saison/SaisonArtifice";
import { SaisonBallons } from "@/components/common/saison/SaisonBallons";
import { SaisonImage } from "@/components/common/saison/SaisonImage";

/**
 * Les fêtes autour de la maquette de téléphone du héros.
 * Noël : le Père Noël en haut, un renne et un cadeau en bas. Nouvel An : un fêtard en haut, champagne et coupes en bas.
 * À placer dans le parent `relative` de la maquette. Rien hors des fêtes.
 */
export function MarketingSaisonHero() {
  const saison = useSaison();
  if (!saison) return null;

  if (saison === "noel") {
    return (
      <div aria-hidden data-saison="noel" className="pointer-events-none absolute inset-0 z-10">
        <SaisonImage nom="pereNoel" className="saison-bob absolute -top-6 right-0 w-24 md:-top-10 md:w-32" sizes="128px" priority />
        <SaisonImage nom="renne" className="absolute -right-2 bottom-2 hidden w-28 -scale-x-100 sm:block lg:-right-10 lg:w-36" sizes="144px" />
        <SaisonImage nom="cadeau" className="absolute bottom-0 left-2 w-12 md:w-14" sizes="56px" />
      </div>
    );
  }

  return (
    <div aria-hidden data-saison="nouvel-an" className="pointer-events-none absolute inset-0 z-10">
      <SaisonImage nom="fetard" className="saison-bob absolute -top-6 right-0 w-24 md:-top-10 md:w-32" sizes="128px" priority />
      <SaisonImage nom="champagne" className="absolute -right-2 bottom-2 hidden w-24 sm:block lg:-right-8 lg:w-32" sizes="128px" />
      <SaisonImage nom="coupes" className="absolute bottom-0 left-2 w-14 md:w-16" sizes="64px" />
    </div>
  );
}

/**
 * Fond du héros au Nouvel An : feux d'artifice et ballons qui montent, derrière le texte.
 * À placer dans l'en-tête `relative isolate`. Rien hors Nouvel An.
 */
export function MarketingSaisonHeroFond() {
  const saison = useSaison();
  if (saison !== "nouvel-an") return null;

  return (
    <div aria-hidden data-saison="nouvel-an" className="pointer-events-none absolute inset-0 -z-10">
      <SaisonArtifice className="opacity-70" />
      <SaisonBallons />
    </div>
  );
}
