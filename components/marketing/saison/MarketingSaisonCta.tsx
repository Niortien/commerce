"use client";

import type { CSSProperties } from "react";
import { useSaison } from "@/hooks/useSaison";
import { Boule } from "@/components/common/saison/SaisonArt";
import { SaisonArtifice } from "@/components/common/saison/SaisonArtifice";
import { SaisonImage } from "@/components/common/saison/SaisonImage";
import { COULEURS_BOULES } from "@/components/common/saison/saisonImages";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

/**
 * Les fêtes dans le grand encadré d'appel à l'inscription : boules suspendues au bord haut, et dans les coins bas
 * (écrans larges) sapin, cadeaux et Père Noël à Noël ; champagne, coupes, cotillons et fêtard au Nouvel An,
 * avec des feux d'artifice derrière le texte. À placer dans l'encadré `relative isolate`. Rien hors des fêtes.
 */
export function MarketingSaisonCta() {
  const saison = useSaison();
  if (!saison) return null;
  const couleurs = COULEURS_BOULES[saison];
  const fil = saison === "noel" ? "#F0B429" : "#D9DEE7";

  return (
    <div aria-hidden data-saison={saison} className="pointer-events-none absolute inset-0">
      {saison === "nouvel-an" && <SaisonArtifice className="-z-10 opacity-80" />}
      <div className="absolute inset-x-6 top-0 flex justify-between md:inset-x-16">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className={`saison-sway flex-col items-center ${i % 2 ? "hidden sm:flex" : "flex"}`}
            style={{ "--d": `${3.4 + (i % 3) * 0.5}s`, "--delay": `${-i * 0.6}s` } as VarStyle}
          >
            <span className="block w-px" style={{ height: 10 + (i % 3) * 10, backgroundColor: fil }} />
            <Boule couleur={couleurs[i % couleurs.length]} className="h-auto w-6 drop-shadow-md md:w-7" />
          </span>
        ))}
      </div>
      {saison === "noel" ? (
        <>
          <div className="absolute bottom-4 left-4 hidden items-end gap-1 lg:flex">
            <SaisonImage nom="sapin" className="h-28 w-auto" sizes="96px" />
            <SaisonImage nom="cadeau" className="h-12 w-auto" sizes="56px" />
          </div>
          <div className="absolute bottom-4 right-4 hidden items-end gap-1 lg:flex">
            <SaisonImage nom="cadeau" className="h-10 w-auto" sizes="48px" />
            <SaisonImage nom="pereNoel" className="saison-bob h-28 w-auto" sizes="128px" />
          </div>
        </>
      ) : (
        <>
          <div className="absolute bottom-4 left-4 hidden items-end gap-1 lg:flex">
            <SaisonImage nom="champagne" className="h-28 w-auto" sizes="128px" />
            <SaisonImage nom="coupes" className="h-16 w-auto" sizes="72px" />
          </div>
          <div className="absolute bottom-4 right-4 hidden items-end gap-1 lg:flex">
            <SaisonImage nom="cotillons" className="h-12 w-auto" sizes="56px" />
            <SaisonImage nom="fetard" className="saison-bob h-28 w-auto" sizes="128px" />
          </div>
        </>
      )}
    </div>
  );
}
