/** Particule décorative : position, taille, durée et décalage déterministes (aucun aléa → rendu stable). */
export interface Particule {
  x: string;
  s: string;
  d: string;
  delay: string;
  dx: string;
  o: string;
}

function genererParticules(n: number, base: { sMin: number; sMax: number; dMin: number; dMax: number }): Particule[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i * 0.61803398875) % 1;
    const u = (i * 0.7548776662) % 1;
    return {
      x: `${(t * 100).toFixed(1)}%`,
      s: `${(base.sMin + u * (base.sMax - base.sMin)).toFixed(1)}px`,
      d: `${(base.dMin + ((i * 37) % 10) * ((base.dMax - base.dMin) / 10)).toFixed(1)}s`,
      delay: `${-(((i * 53) % 100) / 100) * base.dMax}s`,
      dx: `${((i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 40))).toString()}px`,
      o: (0.45 + u * 0.45).toFixed(2),
    };
  });
}

/** Flocons 3D qui tombent sur la page pendant Noël : peu nombreux, lents, assez grands pour être vus. */
export const FLOCONS_SITE: Particule[] = genererParticules(14, { sMin: 12, sMax: 22, dMin: 12, dMax: 22 });

/** Confettis du Nouvel An : un peu plus nombreux et plus vifs que les flocons, mais toujours discrets. */
export const CONFETTIS_SITE: Particule[] = genererParticules(18, { sMin: 7, sMax: 12, dMin: 9, dMax: 16 });

/** Couleurs des confettis : or, violet, rose fête, argent, vert menthe. */
export const COULEURS_CONFETTIS = ["#F0B429", "#7C3AED", "#EC4899", "#D9DEE7", "#34D399"] as const;
