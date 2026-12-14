"use client";

import { useId, type SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement>;

/** Identifiant de dégradé unique par instance : un dessin masqué (`hidden`) ne casse pas le rendu des autres. */
const useIdSvg = (): string => useId().replace(/[^a-zA-Z0-9_-]/g, "");

/**
 * Boule suspendue, rendu « 3D » assorti aux illustrations Fluent : corps ombré (reflet en haut à gauche,
 * ombre en bas à droite), culot doré, rayure et éclat. `couleur` pilote le corps (rouge de Noël, or du Nouvel An…).
 */
export function Boule({ couleur = "#D7263D", ...props }: ArtProps & { couleur?: string }) {
  const id = useIdSvg();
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

const CONE = "M20 7 L35.5 46 Q20 52.5 4.5 46 Z";

/**
 * Chapeau pointu de fête (Nouvel An) : cône violet à rayures dorées, ombré comme les illustrations 3D,
 * bord brillant et pompon doré. `couleur` pilote le cône.
 */
export function ChapeauFete({ couleur = "#7C3AED", ...props }: ArtProps & { couleur?: string }) {
  const id = useIdSvg();
  const ombre = `chapeau-ombre-${id}`;
  const decoupe = `chapeau-decoupe-${id}`;
  const pompon = `chapeau-pompon-${id}`;

  return (
    <svg viewBox="0 0 40 54" aria-hidden focusable="false" {...props}>
      <defs>
        <linearGradient id={ombre} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
        <radialGradient id={pompon} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFF4C2" />
          <stop offset="55%" stopColor="#F0B429" />
          <stop offset="100%" stopColor="#B7791F" />
        </radialGradient>
        <clipPath id={decoupe}>
          <path d={CONE} />
        </clipPath>
      </defs>
      <path d={CONE} fill={couleur} />
      <g clipPath={`url(#${decoupe})`}>
        <path d="M0 21 L40 11 L40 16.5 L0 26.5 Z M0 32.5 L40 22.5 L40 28 L0 38 Z M0 44 L40 34 L40 39.5 L0 49.5 Z" fill="#F0B429" />
        <circle cx="13" cy="30" r="1.3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="24" cy="40" r="1.3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="21" cy="19" r="1.1" fill="#FFFFFF" opacity="0.8" />
        <rect width="40" height="54" fill={`url(#${ombre})`} />
      </g>
      <path d="M4.8 45.6 Q20 52.6 35.2 45.6" fill="none" stroke="#FFE08A" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="20" cy="6" r="5.4" fill={`url(#${pompon})`} />
    </svg>
  );
}

const RAYONS = 12;

/** Gerbe de feu d'artifice : rayons longs et courts en alternance, chacun terminé par une étincelle. */
export function GerbeArtifice({ couleur = "#F0B429", eclat = "#EC4899", ...props }: ArtProps & { couleur?: string; eclat?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden focusable="false" {...props}>
      {Array.from({ length: RAYONS }, (_, i) => {
        const long = i % 2 === 0;
        const c = long ? couleur : eclat;
        return (
          <g key={i} transform={`rotate(${(i * 360) / RAYONS})`}>
            <line x1="0" y1="-11" x2="0" y2={long ? -38 : -28} stroke={c} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="0" cy={long ? -45 : -35} r="2.8" fill={c} />
          </g>
        );
      })}
      <circle r="4.5" fill={couleur} />
    </svg>
  );
}
