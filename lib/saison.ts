import { fromDate } from "@internationalized/date";

/** Fuseau métier : la Côte d'Ivoire (jamais celui de l'appareil). */
const FUSEAU_SAISON = "Africa/Abidjan";

/**
 * Thème saisonnier de fin d'année, piloté uniquement par la date.
 * Source unique : tout décor saisonnier lit ce module, aucune date n'est codée ailleurs.
 *
 * Calendrier (bornes incluses, mois 1–12) :
 *  - Noël       : 1er décembre → 25 décembre
 *  - Nouvel An  : 27 décembre → 20 janvier
 *  - sinon      : null (aucun visuel saisonnier)
 */
export type Saison = "noel" | "nouvel-an";

export interface JourCalendaire {
  month: number;
  day: number;
}

export const NOEL_DEBUT: JourCalendaire = { month: 12, day: 1 };
export const NOEL_FIN: JourCalendaire = { month: 12, day: 25 };
export const NOUVEL_AN_DEBUT: JourCalendaire = { month: 12, day: 27 };
/** Fin du thème Nouvel An (début janvier, année suivante). */
export const NOUVEL_AN_FIN: JourCalendaire = { month: 1, day: 20 };

const ordre = (j: JourCalendaire): number => j.month * 100 + j.day;

/** Saison pour un jour du calendrier (sans notion d'année : la période chevauche le 31/12). */
export function getSaisonPourJour(jour: JourCalendaire): Saison | null {
  const n = ordre(jour);
  if (n >= ordre(NOEL_DEBUT) && n <= ordre(NOEL_FIN)) return "noel";
  if (n >= ordre(NOUVEL_AN_DEBUT) || n <= ordre(NOUVEL_AN_FIN)) return "nouvel-an";
  return null;
}

/** Saison à un instant donné, lue dans le fuseau d'Abidjan. */
export function getSaison(date: Date = new Date()): Saison | null {
  const { month, day } = fromDate(date, FUSEAU_SAISON);
  return getSaisonPourJour({ month, day });
}

/** L'année que l'on fête : en décembre, celle qui arrive ; en janvier, celle qui commence (fuseau d'Abidjan). */
export function getAnneeNouvelle(date: Date = new Date()): number {
  const { year, month } = fromDate(date, FUSEAU_SAISON);
  return month === 12 ? year + 1 : year;
}
