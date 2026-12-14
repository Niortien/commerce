"use client";

import { SaisonChute } from "@/components/common/saison/SaisonChute";
import { SaisonCoucou } from "@/components/common/saison/SaisonCoucou";
import { SaisonSuspensions } from "@/components/common/saison/SaisonSuspensions";
import { SaisonTraineau } from "@/components/common/saison/SaisonTraineau";
import { useSaison } from "@/hooks/useSaison";

/**
 * Décor des fêtes commun à tout le site de présentation (accueil et guides) : boules et pendentifs suspendus
 * sous la barre, neige (Noël) ou confettis (Nouvel An), traîneau qui traverse l'écran (Noël) et personnage
 * qui fait coucou au bord droit. Fixe, jamais cliquable ; rien hors des fêtes.
 */
export function MarketingSaisonDecor() {
  const saison = useSaison();
  if (!saison) return null;

  return (
    <>
      <SaisonSuspensions className="top-16" />
      <SaisonTraineau className="fixed inset-x-0 top-[72px] z-30 h-24 md:top-20 md:h-32" />
      <SaisonChute />
      {/* Cadre fixe au débordement coupé : caché hors écran, le personnage n'élargit jamais la page. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <SaisonCoucou className="bottom-8 md:bottom-10" />
      </div>
    </>
  );
}
