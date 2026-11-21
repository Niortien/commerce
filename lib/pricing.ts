/**
 * Tarifs des abonnements Mon Djossi, en FCFA : source unique pour le site de présentation, l'inscription et le Super Admin.
 * Miroir de Abonnement::TARIFS_FCFA côté backend (montant enregistré par défaut) : changer un prix = changer les deux.
 * Trimestriel = 3 mois au tarif mensuel −10 %, annuel = 12 mois −20 %.
 */
export type PlanCode = "ESSAI" | "MENSUEL" | "TRIMESTRIEL" | "ANNUEL";

export const PLAN_PRIX_FCFA: Record<PlanCode, number> = {
  ESSAI: 0,
  MENSUEL: 5_000,
  TRIMESTRIEL: 13_500,
  ANNUEL: 48_000,
};

const MOIS: Record<PlanCode, number> = { ESSAI: 0, MENSUEL: 1, TRIMESTRIEL: 3, ANNUEL: 12 };

/** « 13 500 FCFA » (espace insécable fine entre les milliers). */
export function formatFcfa(montant: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(montant)} FCFA`;
}

/** Prix d'un plan, ou « Gratuit » pour l'essai. */
export function prixPlan(plan: PlanCode): string {
  return plan === "ESSAI" ? "Gratuit" : formatFcfa(PLAN_PRIX_FCFA[plan]);
}

/** Équivalent par mois d'un plan payant (arrondi), ou null pour l'essai. */
export function prixParMois(plan: PlanCode): number | null {
  return MOIS[plan] === 0 ? null : Math.round(PLAN_PRIX_FCFA[plan] / MOIS[plan]);
}

/** Économie en % par rapport à 12 mois au tarif mensuel, ou null s'il n'y en a pas. */
export function remisePourcent(plan: PlanCode): number | null {
  if (MOIS[plan] <= 1) return null;
  const plein = PLAN_PRIX_FCFA.MENSUEL * MOIS[plan];
  return Math.round((1 - PLAN_PRIX_FCFA[plan] / plein) * 100);
}
