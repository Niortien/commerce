"use client";

import { useId, type SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement>;

/**
 * Boule de Noël suspendue, rendu « 3D » assorti aux illustrations Fluent : corps ombré (reflet en haut à gauche,
 * ombre en bas à droite), culot doré, rayure et éclat. `couleur` pilote le corps. Identifiants de dégradés uniques
 * par instance : une boule masquée (`hidden`) ne casse pas le rendu des autres.
 */
export function BouleNoel({ couleur = "#D7263D", ...props }: ArtProps & { couleur?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ombre = `boule-ombre-${id}`;
  const culot = `boule-culot-${id}`;

  return (
    <svg viewBox="0 0 40 60" aria-hidden focusable="false" {...props}>
      <defs>
        <radialGradient id={ombre} cx="34%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>
        <linearGradient id={culot} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#B7791F" />
          <stop offset="45%" stopColor="#FFE08A" />
          <stop offset="100%" stopColor="#B7791F" />
        </linearGradient>
      </defs>
      <rect x="18.2" y="0" width="1.6" height="12" fill="#C9A227" />
      <rect x="14" y="10" width="12" height="7" rx="2" fill={`url(#${culot})`} />
      <circle cx="20" cy="37.5" r="19" fill={couleur} />
      <path d="M3.4 33.5c10 6 23.2 6 33.2 0M3.9 41.5c10 6 22.2 6 32.2 0" fill="none" stroke="#F0B429" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <circle cx="20" cy="37.5" r="19" fill={`url(#${ombre})`} />
      <ellipse cx="12.5" cy="28" rx="3.2" ry="6" fill="#FFFFFF" opacity="0.55" transform="rotate(28 12.5 28)" />
    </svg>
  );
}
