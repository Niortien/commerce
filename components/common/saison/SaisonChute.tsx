"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSaison } from "@/hooks/useSaison";
import { SaisonImage } from "./SaisonImage";
import { CONFETTIS_SITE, COULEURS_CONFETTIS, FLOCONS_SITE, type Particule } from "./particules";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

const styleParticule = (p: Particule): VarStyle => ({
  "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--dx": p.dx, "--o": p.o,
});

/**
 * Ce qui tombe sur toute la page, devant le contenu, sans jamais capter un clic : des flocons 3D à Noël,
 * des confettis colorés au Nouvel An. Moitié moins sur mobile ; masqué sous « réduire les animations ».
 */
export function SaisonChute() {
  const saison = useSaison();
  if (!saison) return null;

  return (
    <div aria-hidden data-saison-chute={saison} className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {saison === "noel"
        ? FLOCONS_SITE.map((p, i) => (
            <span key={i} className={cn("saison-flocon", i % 2 && "hidden md:block")} style={styleParticule(p)}>
              <SaisonImage nom="flocon" className="h-full w-full" sizes="24px" />
            </span>
          ))
        : CONFETTIS_SITE.map((p, i) => (
            <span
              key={i}
              className={cn("saison-confetti", i % 2 && "hidden md:block", i % 3 === 0 && "rounded-full")}
              style={{ ...styleParticule(p), backgroundColor: COULEURS_CONFETTIS[i % COULEURS_CONFETTIS.length] }}
            />
          ))}
    </div>
  );
}
