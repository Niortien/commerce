"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { getAnneeNouvelle, type Saison } from "@/lib/saison";
import { Boule } from "./SaisonArt";
import { SaisonArtifice } from "./SaisonArtifice";
import { SaisonImage } from "./SaisonImage";
import { COULEURS_BOULES } from "./saisonImages";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

const FOND: Record<Saison, string> = {
  noel: "linear-gradient(180deg, #14532D 0%, #0F3D22 100%)",
  "nouvel-an": "linear-gradient(180deg, #2A1B5C 0%, #1B1240 100%)",
};

interface Props {
  /** Qui présente ses vœux : « toute l'équipe Mon Djossi », le nom d'une boutique… */
  signature: string;
  className?: string;
}

/**
 * Scène de fête posée au-dessus d'un pied de page, avec une rangée de boules qui se balancent.
 * Noël : attelage de rennes, Père Noël, sapin, cadeaux, bonhomme de neige, « Joyeux Noël ».
 * Nouvel An : champagne, coupes, ballon, cotillons, fêtard, feux d'artifice, « Bonne année 20xx ».
 * Rien le reste de l'année.
 */
export function SaisonFooterScene({ signature, className }: Props) {
  const saison = useSaison();
  if (!saison) return null;
  const voeu = saison === "noel" ? "Joyeux Noël" : `Bonne année ${getAnneeNouvelle()}`;
  const couleurs = COULEURS_BOULES[saison];

  return (
    <section
      aria-label={`${voeu} de la part de ${signature}`}
      data-saison={saison}
      className={cn("relative overflow-hidden", className)}
      style={{ background: FOND[saison], color: "#fff" }}
    >
      {saison === "nouvel-an" && <SaisonArtifice className="opacity-80" />}

      <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 9 }, (_, i) => (
          <Boule
            key={i}
            couleur={couleurs[i % couleurs.length]}
            className={cn("saison-sway h-auto origin-top", i % 2 ? "w-5" : "w-7", i > 4 && "hidden sm:block")}
            style={{ "--d": `${3.4 + (i % 3) * 0.6}s`, "--delay": `${-i * 0.5}s` } as VarStyle}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-end gap-2 px-4 pt-20 md:px-6">
        {saison === "noel" ? (
          <div aria-hidden className="flex items-end gap-1 sm:gap-2">
            <SaisonImage nom="renne" className="h-16 w-auto sm:hidden" sizes="80px" />
            <SaisonImage nom="attelage" className="hidden h-24 w-auto sm:block md:h-32" sizes="400px" />
          </div>
        ) : (
          <div aria-hidden className="flex items-end gap-1 sm:gap-2">
            <SaisonImage nom="champagne" className="h-16 w-auto sm:h-24 md:h-28" sizes="128px" />
            <SaisonImage nom="coupes" className="hidden h-16 w-auto sm:block md:h-20" sizes="96px" />
          </div>
        )}

        <p className="pb-6 text-center text-lg font-extrabold uppercase leading-tight tracking-[0.06em] sm:text-2xl">
          {voeu}
          <span className="block text-[13px] font-semibold normal-case tracking-normal" style={{ color: "#F0B429" }}>
            de la part de {signature}
          </span>
        </p>

        {saison === "noel" ? (
          <div aria-hidden className="flex items-end justify-end gap-1 sm:gap-2">
            <SaisonImage nom="sapin" className="hidden h-24 w-auto md:block md:h-28" sizes="96px" />
            <SaisonImage nom="cadeau" className="hidden h-10 w-auto sm:block md:h-12" sizes="56px" />
            <SaisonImage nom="bonhomme" className="hidden h-20 w-auto lg:block" sizes="96px" />
            <SaisonImage nom="pereNoel" className="saison-bob h-16 w-auto sm:h-24 md:h-28" sizes="128px" />
          </div>
        ) : (
          <div aria-hidden className="flex items-end justify-end gap-1 sm:gap-2">
            <SaisonImage nom="ballon" className="saison-bob hidden h-24 w-auto md:block md:h-28" sizes="96px" />
            <SaisonImage nom="bouleCotillons" className="hidden h-10 w-auto sm:block md:h-12" sizes="64px" />
            <SaisonImage nom="cotillons" className="hidden h-16 w-auto lg:block" sizes="80px" />
            <SaisonImage nom="fetard" className="saison-bob h-16 w-auto sm:h-24 md:h-28" sizes="128px" />
          </div>
        )}
      </div>
    </section>
  );
}
