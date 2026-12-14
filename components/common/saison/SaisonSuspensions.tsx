"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { Boule } from "./SaisonArt";
import { SaisonImage } from "./SaisonImage";
import { COULEURS_BOULES, PENDENTIFS } from "./saisonImages";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

interface Suspension {
  side: "left" | "right";
  at: string;
  top: string;
  w: number;
  /** Une boule (indice dans les couleurs de la saison) ou l'un des deux pendentifs de la saison. */
  objet: { boule: number } | { pendentif: 0 | 1 };
  d: string;
  /** Masqué sur mobile (bords trop étroits). */
  extra?: boolean;
}

const SUSPENSIONS: ReadonlyArray<Suspension> = [
  { side: "left", at: "1.5%", top: "-14px", w: 30, objet: { boule: 0 }, d: "3.6s" },
  { side: "left", at: "5.5%", top: "-2px", w: 22, objet: { pendentif: 0 }, d: "4.2s" },
  { side: "left", at: "9%", top: "-34px", w: 24, objet: { boule: 1 }, d: "4.4s", extra: true },
  { side: "left", at: "13%", top: "-8px", w: 28, objet: { boule: 2 }, d: "3.9s", extra: true },
  { side: "left", at: "17%", top: "4px", w: 20, objet: { pendentif: 1 }, d: "4.8s", extra: true },
  { side: "left", at: "21%", top: "-26px", w: 24, objet: { boule: 3 }, d: "3.7s", extra: true },
  { side: "right", at: "1.5%", top: "-24px", w: 28, objet: { boule: 2 }, d: "4.1s" },
  { side: "right", at: "5.5%", top: "4px", w: 20, objet: { pendentif: 1 }, d: "4.6s" },
  { side: "right", at: "9%", top: "-10px", w: 32, objet: { boule: 0 }, d: "3.5s", extra: true },
  { side: "right", at: "13.5%", top: "-2px", w: 22, objet: { pendentif: 0 }, d: "4.3s", extra: true },
  { side: "right", at: "17%", top: "-30px", w: 24, objet: { boule: 1 }, d: "4.7s", extra: true },
  { side: "right", at: "21%", top: "-16px", w: 26, objet: { boule: 0 }, d: "3.8s", extra: true },
];

/** Fil des pendentifs : doré à Noël, argenté au Nouvel An (comme la corde des guirlandes). */
const FIL = { noel: "#C9A227", "nouvel-an": "#C0C7D4" } as const;

/**
 * Boules et pendentifs qui se balancent depuis le haut de l'écran, aux deux bords
 * (cloches et étoiles à Noël ; étoiles brillantes et étincelles au Nouvel An).
 * Fixe, jamais interactif ; `className` place la ligne d'accroche (sous une barre collante, par exemple).
 */
export function SaisonSuspensions({ className }: { className?: string }) {
  const saison = useSaison();
  if (!saison) return null;
  const couleurs = COULEURS_BOULES[saison];
  const pendentifs = PENDENTIFS[saison];

  return (
    <div aria-hidden data-saison-decor={saison} className={cn("pointer-events-none fixed inset-x-0 top-0 z-40 h-0", className)}>
      {SUSPENSIONS.map((b, i) => {
        const cote = b.side === "left" ? { left: b.at } : { right: b.at };
        const style: VarStyle = { ...cote, top: b.top, width: b.w, "--d": b.d, "--delay": `${-i * 0.6}s` };
        return (
          <span key={i} className={cn("saison-sway absolute origin-top flex-col items-center", b.extra ? "hidden sm:flex" : "flex")} style={style}>
            {"pendentif" in b.objet ? (
              <>
                <span className="block h-7 w-px" style={{ backgroundColor: FIL[saison] }} />
                <SaisonImage nom={pendentifs[b.objet.pendentif]} className="h-auto w-full drop-shadow-md" sizes="40px" />
              </>
            ) : (
              <Boule couleur={couleurs[b.objet.boule % couleurs.length]} className="h-auto w-full drop-shadow-md" />
            )}
          </span>
        );
      })}
    </div>
  );
}
