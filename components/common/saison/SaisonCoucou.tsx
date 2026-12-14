"use client";

import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import type { Saison } from "@/lib/saison";
import { SaisonImage } from "./SaisonImage";
import type { SaisonImageNom } from "./saisonImages";

const PERSONNAGES: Record<Saison, { image: SaisonImageNom; bulle: string; couleur: string }> = {
  noel: { image: "pereNoel", bulle: "Ho ho ho !", couleur: "#B91C1C" },
  "nouvel-an": { image: "fetard", bulle: "Bonne année !", couleur: "#6D28D9" },
};

/**
 * Un personnage passe la tête depuis le bord droit, lance son vœu dans une bulle, puis repart :
 * le Père Noël (« Ho ho ho ! ») à Noël, un fêtard au chapeau pointu (« Bonne année ! ») au Nouvel An.
 * Par défaut en absolu dans un parent `relative` au débordement coupé ; `className` règle la hauteur
 * ou le passe en `fixed`. Jamais cliquable. Immobile, à moitié caché, sous « réduire les animations ».
 */
export function SaisonCoucou({ className = "bottom-6" }: { className?: string }) {
  const saison = useSaison();
  if (!saison) return null;
  const p = PERSONNAGES[saison];

  return (
    <div aria-hidden data-saison-coucou={saison} className={cn("pointer-events-none absolute right-0", className)}>
      <div className="saison-coucou relative">
        <span
          className="saison-bulle absolute -top-7 left-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold shadow-lg md:text-sm"
          style={{ backgroundColor: "#FFFFFF", color: p.couleur }}
        >
          {p.bulle}
        </span>
        <SaisonImage nom={p.image} className="h-auto w-16 drop-shadow-xl md:w-24" sizes="96px" />
      </div>
    </div>
  );
}
