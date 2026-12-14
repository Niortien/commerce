"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "./SaisonArt";
import { NoelImage } from "./NoelImage";

const GUIRLANDE = ["#D7263D", "#F0B429", "#1FA971", "#E9E4DA", "#D7263D", "#F0B429", "#1FA971", "#E9E4DA", "#D7263D"];

interface Props {
  /** Qui souhaite le Noël : « toute l'équipe Mon Djossi », le nom d'une boutique… */
  signature: string;
  className?: string;
}

/**
 * Scène de Noël posée au-dessus d'un pied de page : attelage de rennes, Père Noël, sapin, cadeaux, bonhomme de neige
 * et guirlande de boules. Rien hors Noël.
 */
export function SaisonFooterScene({ signature, className }: Props) {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <section
      aria-label={`Joyeux Noël de la part de ${signature}`}
      data-saison="noel"
      className={cn("relative overflow-hidden", className)}
      style={{ background: "linear-gradient(180deg, #14532D 0%, #0F3D22 100%)", color: "#fff" }}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around">
        {GUIRLANDE.map((c, i) => (
          <BouleNoel
            key={i}
            couleur={c}
            className={`saison-sway h-auto origin-top ${i % 2 ? "w-5" : "w-7"} ${i > 4 ? "hidden sm:block" : ""}`}
            style={{ "--d": `${3.4 + (i % 3) * 0.6}s`, "--delay": `${-i * 0.5}s` } as CSSProperties}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-end gap-2 px-4 pt-20 md:px-6">
        <div aria-hidden className="flex items-end gap-1 sm:gap-2">
          <NoelImage nom="renne" className="h-16 w-auto sm:hidden" sizes="80px" />
          <NoelImage nom="attelage" className="hidden h-24 w-auto sm:block md:h-32" sizes="400px" />
        </div>

        <p className="pb-6 text-center text-lg font-extrabold uppercase leading-tight tracking-[0.06em] sm:text-2xl">
          Joyeux Noël
          <span className="block text-[13px] font-semibold normal-case tracking-normal" style={{ color: "#F0B429" }}>
            de la part de {signature}
          </span>
        </p>

        <div aria-hidden className="flex items-end justify-end gap-1 sm:gap-2">
          <NoelImage nom="sapin" className="hidden h-24 w-auto md:block md:h-28" sizes="96px" />
          <NoelImage nom="cadeau" className="hidden h-10 w-auto sm:block md:h-12" sizes="56px" />
          <NoelImage nom="bonhomme" className="hidden h-20 w-auto lg:block" sizes="96px" />
          <NoelImage nom="pereNoel" className="saison-bob h-16 w-auto sm:h-24 md:h-28" sizes="128px" />
        </div>
      </div>
    </section>
  );
}
