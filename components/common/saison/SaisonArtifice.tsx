"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { GerbeArtifice } from "./SaisonArt";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

interface Gerbe {
  left: string;
  top: string;
  taille: string;
  couleur: string;
  eclat: string;
  delai: string;
  /** Masquée sur mobile. */
  extra?: boolean;
}

const GERBES: ReadonlyArray<Gerbe> = [
  { left: "6%", top: "10%", taille: "w-14 md:w-20", couleur: "#F0B429", eclat: "#EC4899", delai: "0s" },
  { left: "82%", top: "4%", taille: "w-16 md:w-24", couleur: "#A78BFA", eclat: "#F0B429", delai: "-1.3s" },
  { left: "30%", top: "2%", taille: "w-10 md:w-14", couleur: "#EC4899", eclat: "#D9DEE7", delai: "-2.4s", extra: true },
  { left: "60%", top: "22%", taille: "w-12 md:w-16", couleur: "#34D399", eclat: "#F0B429", delai: "-0.7s", extra: true },
  { left: "92%", top: "40%", taille: "w-10 md:w-12", couleur: "#F0B429", eclat: "#7C3AED", delai: "-3.1s", extra: true },
];

/**
 * Feux d'artifice du Nouvel An : des gerbes colorées éclosent puis s'effacent, chacune à son rythme.
 * En absolu dans un parent `relative` (`className` règle la zone). Rien hors Nouvel An ;
 * figées, à demi transparentes, sous « réduire les animations ».
 */
export function SaisonArtifice({ className }: { className?: string }) {
  const saison = useSaison();
  if (saison !== "nouvel-an") return null;

  return (
    <div aria-hidden data-saison-artifice className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {GERBES.map((g, i) => {
        const style: VarStyle = { left: g.left, top: g.top, "--delay": g.delai };
        return (
          <span key={i} className={cn("saison-burst absolute", g.taille, g.extra && "hidden sm:block")} style={style}>
            <GerbeArtifice couleur={g.couleur} eclat={g.eclat} className="h-auto w-full" />
          </span>
        );
      })}
    </div>
  );
}
