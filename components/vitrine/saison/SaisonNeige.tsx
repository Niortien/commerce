"use client";

import type { CSSProperties } from "react";
import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "./NoelImage";
import { FLOCONS_SITE, type Particule } from "./particules";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

const styleFlocon = (p: Particule): VarStyle => ({
  "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--dx": p.dx, "--o": p.o,
});

/**
 * Neige sur toute la page : quelques flocons 3D tombent lentement devant le contenu, sans jamais capter un clic.
 * Moitié moins de flocons sur mobile ; masquée sous « réduire les animations » (voir `.saison-flocon`).
 */
export function SaisonNeige() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison-neige className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLOCONS_SITE.map((p, i) => (
        <span key={i} className={`saison-flocon ${i % 2 ? "hidden md:block" : ""}`} style={styleFlocon(p)}>
          <NoelImage nom="flocon" className="h-full w-full" sizes="24px" />
        </span>
      ))}
    </div>
  );
}
