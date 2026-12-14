"use client";

import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "./NoelImage";

/**
 * Le Père Noël passe la tête depuis le bord droit de son parent (« Ho ho ho ! »), puis repart.
 * Parent `relative` au débordement coupé (sinon, caché, il élargirait la page) ; `className` règle la hauteur.
 * Jamais cliquable. Immobile, à moitié caché, sous « réduire les animations ».
 */
export function SaisonPereNoelCoucou({ className = "bottom-6" }: { className?: string }) {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison-coucou className={cn("pointer-events-none absolute right-0", className)}>
      <div className="saison-coucou relative">
        <span
          className="saison-bulle absolute -top-7 left-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold shadow-lg md:text-sm"
          style={{ backgroundColor: "#FFFFFF", color: "#B91C1C" }}
        >
          Ho ho ho !
        </span>
        <NoelImage nom="pereNoel" className="h-auto w-16 drop-shadow-xl md:w-24" sizes="96px" />
      </div>
    </div>
  );
}
