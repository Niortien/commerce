import type { Saison } from "@/lib/saison";

/**
 * Illustrations 3D des fêtes (`public/images/noel/` et `public/images/nouvel-an/`, Fluent Emoji de Microsoft,
 * licence MIT — voir LICENCE.txt). Dimensions intrinsèques : `next/image` en a besoin pour réserver la place.
 */
export const SAISON_IMAGES = {
  // Noël
  pereNoel: { src: "/images/noel/pere-noel.png", width: 216, height: 229 },
  renne: { src: "/images/noel/renne.png", width: 242, height: 229 },
  attelage: { src: "/images/noel/attelage.png", width: 726, height: 251 },
  bonnet: { src: "/images/noel/bonnet.png", width: 201, height: 81 },
  sapin: { src: "/images/noel/sapin.png", width: 148, height: 228 },
  cadeau: { src: "/images/noel/cadeau.png", width: 214, height: 227 },
  bonhomme: { src: "/images/noel/bonhomme-de-neige.png", width: 221, height: 228 },
  cloche: { src: "/images/noel/cloche.png", width: 212, height: 228 },
  etoile: { src: "/images/noel/etoile.png", width: 226, height: 223 },
  flocon: { src: "/images/noel/flocon.png", width: 218, height: 228 },
  // Nouvel An
  fetard: { src: "/images/nouvel-an/fetard.png", width: 226, height: 218 },
  champagne: { src: "/images/nouvel-an/champagne.png", width: 229, height: 228 },
  coupes: { src: "/images/nouvel-an/coupes.png", width: 218, height: 228 },
  cotillons: { src: "/images/nouvel-an/cotillons.png", width: 218, height: 227 },
  bouleCotillons: { src: "/images/nouvel-an/boule-cotillons.png", width: 229, height: 174 },
  ballon: { src: "/images/nouvel-an/ballon.png", width: 170, height: 228 },
  etoileBrillante: { src: "/images/nouvel-an/etoile-brillante.png", width: 226, height: 223 },
  etincelles: { src: "/images/nouvel-an/etincelles.png", width: 227, height: 204 },
} as const;

export type SaisonImageNom = keyof typeof SAISON_IMAGES;

/** Couleurs des boules — Noël : rouge, or, vert sapin, blanc nacré ; Nouvel An : or, violet nuit, argent, rose fête. */
export const COULEURS_BOULES: Record<Saison, readonly string[]> = {
  noel: ["#D7263D", "#F0B429", "#1FA971", "#E9E4DA"],
  "nouvel-an": ["#F0B429", "#7C3AED", "#D9DEE7", "#EC4899"],
};

/** Les deux illustrations suspendues entre les boules (guirlandes, décor des bords d'écran). */
export const PENDENTIFS: Record<Saison, readonly [SaisonImageNom, SaisonImageNom]> = {
  noel: ["cloche", "etoile"],
  "nouvel-an": ["etoileBrillante", "etincelles"],
};
