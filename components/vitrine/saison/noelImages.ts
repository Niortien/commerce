/**
 * Illustrations 3D de Noël (`public/images/noel/`, Fluent Emoji de Microsoft, licence MIT — voir LICENCE.txt).
 * Dimensions intrinsèques des fichiers : `next/image` en a besoin pour réserver la place et générer le srcset.
 */
export const NOEL_IMAGES = {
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
} as const;

export type NoelImageNom = keyof typeof NOEL_IMAGES;

/** Couleurs des boules : rouge, or de la marque, vert sapin, blanc nacré. */
export const COULEURS_BOULES = ["#D7263D", "#F0B429", "#1FA971", "#E9E4DA"] as const;
