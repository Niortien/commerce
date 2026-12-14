"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "./NoelImage";

/**
 * Noël sur le mur de l'enseigne (écrans larges) : Père Noël, renne et cadeaux en bas à droite.
 * À placer dans le mur `relative`. Rien hors Noël.
 */
export function VitrineSaisonMur() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison="noel" className="pointer-events-none absolute bottom-6 right-6 hidden items-end gap-1 min-[900px]:flex">
      <NoelImage nom="cadeau" className="h-12 w-auto" sizes="56px" />
      <NoelImage nom="renne" className="h-24 w-auto -scale-x-100" sizes="112px" />
      <NoelImage nom="pereNoel" className="saison-bob h-28 w-auto" sizes="128px" />
    </div>
  );
}
