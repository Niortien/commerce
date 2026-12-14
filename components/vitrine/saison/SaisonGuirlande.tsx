"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "./SaisonArt";
import { NoelImage } from "./NoelImage";
import { COULEURS_BOULES } from "./noelImages";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

/** Festons : 8 arcs entre des points d'accroche tous les 12,5 % (viewBox 100 × 20, creux à y = 10). */
const ARCS = 8;
const FESTONS = `M0 2${Array.from({ length: ARCS }, (_, i) => ` Q${(i + 0.5) * 12.5} 18 ${(i + 1) * 12.5} 2`).join("")}`;

interface Ornement {
  /** Position horizontale en % de la largeur. */
  x: number;
  /** `creux` : suspendu au bas d'un arc ; `accroche` : au point haut entre deux arcs (masqué sur mobile). */
  point: "creux" | "accroche";
  type: "boule" | "cloche" | "etoile";
  couleur: string;
  /** Longueur de fil en plus, en px (à l'échelle `md`). */
  fil: number;
}

const ORNEMENTS: Ornement[] = [
  ...Array.from({ length: ARCS }, (_, i): Ornement => ({
    x: (i + 0.5) * 12.5,
    point: "creux",
    type: i % 3 === 1 ? "cloche" : "boule",
    couleur: COULEURS_BOULES[i % COULEURS_BOULES.length],
    fil: [6, 16, 10, 22, 8, 18, 12, 4][i],
  })),
  ...Array.from({ length: ARCS - 1 }, (_, i): Ornement => ({
    x: (i + 1) * 12.5,
    point: "accroche",
    type: i % 2 === 0 ? "etoile" : "boule",
    couleur: COULEURS_BOULES[(i + 2) % COULEURS_BOULES.length],
    fil: [4, 10, 2, 12, 6, 14, 8][i],
  })),
];

const ECHELLES = {
  md: { haut: "h-[96px]", corde: 20, boule: 30, image: 26 },
  sm: { haut: "h-[60px]", corde: 14, boule: 18, image: 17 },
} as const;

interface SaisonGuirlandeProps {
  taille?: keyof typeof ECHELLES;
  className?: string;
}

/**
 * Guirlande de Noël pleine largeur : corde dorée en festons, boules, cloches et étoiles qui se balancent.
 * Purement décorative (aria-hidden, jamais cliquable), rendue seulement pendant Noël.
 */
export function SaisonGuirlande({ taille = "md", className }: SaisonGuirlandeProps) {
  const saison = useSaison();
  if (saison !== "noel") return null;
  const e = ECHELLES[taille];
  const k = e.corde / 20;

  return (
    <div aria-hidden data-saison-guirlande className={cn("pointer-events-none relative w-full select-none", e.haut, className)}>
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-x-0 top-0 w-full" style={{ height: e.corde }}>
        <path d={FESTONS} fill="none" stroke="#C9A227" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {ORNEMENTS.map((o, i) => {
        const largeur = o.type === "boule" ? e.boule : e.image;
        const style: VarStyle = {
          left: `${o.x}%`,
          top: (o.point === "creux" ? 10 : 2) * k,
          width: largeur,
          marginLeft: -largeur / 2,
          "--d": `${3.4 + (i % 4) * 0.45}s`,
          "--delay": `${-i * 0.55}s`,
        };
        return (
          <span key={i} className={cn("saison-sway absolute flex flex-col items-center", o.point === "accroche" && "hidden sm:flex")} style={style}>
            <span className="block w-px" style={{ height: Math.round(o.fil * k), backgroundColor: "#C9A227" }} />
            {o.type === "boule" ? (
              <BouleNoel couleur={o.couleur} className="h-auto w-full drop-shadow-md" />
            ) : (
              <NoelImage nom={o.type} className="h-auto w-full drop-shadow-md" sizes="48px" />
            )}
          </span>
        );
      })}
    </div>
  );
}
