"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { SaisonImage } from "./SaisonImage";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

interface Ballon {
  left: string;
  taille: string;
  /** Teinte : le ballon rouge d'origine décliné en or, violet, rose, bleu… */
  teinte: number;
  d: string;
  delai: string;
  extra?: boolean;
}

const BALLONS: ReadonlyArray<Ballon> = [
  { left: "3%", taille: "w-9 md:w-12", teinte: 0, d: "17s", delai: "-2s" },
  { left: "12%", taille: "w-7 md:w-10", teinte: 45, d: "21s", delai: "-11s", extra: true },
  { left: "88%", taille: "w-8 md:w-11", teinte: 270, d: "19s", delai: "-6s" },
  { left: "95%", taille: "w-10 md:w-12", teinte: 320, d: "23s", delai: "-15s", extra: true },
  { left: "58%", taille: "w-7 md:w-9", teinte: 200, d: "25s", delai: "-19s", extra: true },
];

/**
 * Ballons du Nouvel An qui montent lentement du bas vers le haut de leur parent, en se balançant.
 * En absolu dans un parent `relative` au débordement coupé. Rien hors Nouvel An ;
 * absents sous « réduire les animations ».
 */
export function SaisonBallons({ className }: { className?: string }) {
  const saison = useSaison();
  if (saison !== "nouvel-an") return null;

  return (
    <div aria-hidden data-saison-ballons className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {BALLONS.map((b, i) => {
        const style: VarStyle = { left: b.left, "--d": b.d, "--delay": b.delai };
        return (
          <span key={i} className={cn("saison-envol absolute inset-y-0", b.extra && "hidden sm:block")} style={style}>
            <span className={cn("saison-sway absolute bottom-full left-0 block", b.taille)} style={{ transformOrigin: "bottom center", "--d": "5s", "--delay": b.delai } as VarStyle}>
              <SaisonImage nom="ballon" className="h-auto w-full drop-shadow-md" style={{ filter: `hue-rotate(${b.teinte}deg) saturate(1.1)` }} sizes="48px" />
            </span>
          </span>
        );
      })}
    </div>
  );
}
