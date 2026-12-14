"use client";

import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NoelImage } from "./NoelImage";

const TRAINEE = [
  { droite: "-14px", haut: "30%", taille: "w-3", delai: "0s" },
  { droite: "-30px", haut: "52%", taille: "w-2.5", delai: "-0.6s" },
  { droite: "-46px", haut: "38%", taille: "w-2", delai: "-1.2s" },
];

/**
 * Le traîneau du Père Noël tiré par ses rennes traverse l'écran de droite à gauche, puis disparaît un moment.
 * `className` positionne la bande de vol (ex. `fixed inset-x-0 top-24 h-28`). Absent sous « réduire les animations ».
 */
export function SaisonTraineau({ className }: { className?: string }) {
  const saison = useSaison();
  const reduced = useReducedMotion();
  if (saison !== "noel" || reduced) return null;

  return (
    <div aria-hidden data-saison-traineau className={cn("pointer-events-none overflow-hidden", className)}>
      <div className="saison-fly absolute top-0">
        <div className="saison-bob relative">
          <NoelImage nom="attelage" className="h-auto w-[170px] drop-shadow-lg md:w-[250px]" sizes="250px" />
          {TRAINEE.map((t) => (
            <span key={t.droite} className={cn("saison-bulb absolute", t.taille)} style={{ right: t.droite, top: t.haut, "--delay": t.delai } as React.CSSProperties}>
              <NoelImage nom="etoile" className="h-auto w-full" sizes="24px" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
