"use client";

import { useSaison } from "@/hooks/useSaison";
import { SaisonArtifice } from "@/components/common/saison/SaisonArtifice";
import { SaisonBallons } from "@/components/common/saison/SaisonBallons";
import { SaisonImage } from "@/components/common/saison/SaisonImage";

/**
 * Les fêtes sur le mur de l'enseigne. Noël (écrans larges) : Père Noël, renne et cadeaux en bas à droite.
 * Nouvel An : feux d'artifice et ballons qui montent derrière le texte, et champagne, coupes et cotillons en bas à droite (écrans larges).
 * À placer dans le mur `relative isolate`. Rien hors des fêtes.
 */
export function VitrineSaisonMur() {
  const saison = useSaison();
  if (!saison) return null;

  if (saison === "noel") {
    return (
      <div aria-hidden data-saison="noel" className="pointer-events-none absolute bottom-6 right-6 hidden items-end gap-1 min-[900px]:flex">
        <SaisonImage nom="cadeau" className="h-12 w-auto" sizes="56px" />
        <SaisonImage nom="renne" className="h-24 w-auto -scale-x-100" sizes="112px" />
        <SaisonImage nom="pereNoel" className="saison-bob h-28 w-auto" sizes="128px" />
      </div>
    );
  }

  return (
    <>
      <SaisonArtifice className="-z-10" />
      <SaisonBallons className="-z-10" />
      <div aria-hidden data-saison="nouvel-an" className="pointer-events-none absolute bottom-6 right-6 hidden items-end gap-1 min-[900px]:flex">
        <SaisonImage nom="cotillons" className="h-14 w-auto" sizes="64px" />
        <SaisonImage nom="coupes" className="h-20 w-auto" sizes="96px" />
        <SaisonImage nom="champagne" className="saison-bob h-28 w-auto" sizes="128px" />
      </div>
    </>
  );
}
