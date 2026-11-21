import { differenceInCalendarDays } from "date-fns";
import {
  IconAlertTriangle,
  IconArchive,
  IconCircleCheck,
  IconClockHour4,
  IconHourglassHigh,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import type { IconProps } from "@tabler/icons-react";
import { PlanAbonnement, StatutBoutique } from "@/types";

export type StatusTone = "in" | "return" | "out" | "neutral";

interface StatutMeta {
  label: string;
  tone: StatusTone;
  icon: ComponentType<IconProps>;
}

/** Statut d'une boutique → libellé, rôle couleur et icône (la couleur ne porte jamais le sens seule). */
export const STATUT_BOUTIQUE_META: Record<StatutBoutique, StatutMeta> = {
  [StatutBoutique.EN_ATTENTE]: { label: "En attente", tone: "neutral", icon: IconHourglassHigh },
  [StatutBoutique.ESSAI]: { label: "Période d'essai", tone: "return", icon: IconClockHour4 },
  [StatutBoutique.ACTIF]: { label: "Abonnement actif", tone: "in", icon: IconCircleCheck },
  [StatutBoutique.SUSPENDU]: { label: "Suspendue", tone: "out", icon: IconAlertTriangle },
  [StatutBoutique.ARCHIVE]: { label: "Archivée", tone: "neutral", icon: IconArchive },
};

export const PLAN_LABEL: Record<PlanAbonnement, string> = {
  [PlanAbonnement.ESSAI]: "Essai",
  [PlanAbonnement.MENSUEL]: "Mensuel",
  [PlanAbonnement.TRIMESTRIEL]: "Trimestriel",
  [PlanAbonnement.ANNUEL]: "Annuel",
};

/** Classes statiques (Tailwind doit les voir en clair) par rôle couleur. */
export const TONE_CLASSES: Record<StatusTone, { chip: string; text: string; solid: string }> = {
  in: { chip: "bg-in-dim text-in-text", text: "text-in-text", solid: "bg-in" },
  return: { chip: "bg-return-dim text-return-text", text: "text-return-text", solid: "bg-return" },
  out: { chip: "bg-out-dim text-out-text", text: "text-out-text", solid: "bg-out" },
  neutral: { chip: "bg-surface-high text-text-muted", text: "text-text-muted", solid: "bg-text-dim" },
};

/** Jours calendaires restants avant `dateFin` (négatif si dépassée, même de quelques heures le jour même). */
export function daysUntil(dateFin: string, now: Date = new Date()): number {
  const fin = new Date(dateFin);
  const jours = differenceInCalendarDays(fin, now);
  return jours === 0 && fin.getTime() <= now.getTime() ? -1 : jours;
}

export function formatDaysLeft(days: number): string {
  if (days < 0) return "Expiré";
  if (days === 0) return "Expire aujourd'hui";
  if (days === 1) return "1 jour restant";
  return `${days} jours restants`;
}

/** Durée habituelle de chaque plan (jours), utilisée pour pré-remplir la date de fin (miroir de Abonnement::DUREE_PLAN_JOURS). */
export const PLAN_DUREE_JOURS: Record<PlanAbonnement, number> = {
  [PlanAbonnement.ESSAI]: 14,
  [PlanAbonnement.MENSUEL]: 30,
  [PlanAbonnement.TRIMESTRIEL]: 90,
  [PlanAbonnement.ANNUEL]: 365,
};

/** Statuts où la boutique ne peut plus utiliser le stock ni la caisse. */
export const STATUTS_BLOQUES: ReadonlySet<StatutBoutique> = new Set([
  StatutBoutique.SUSPENDU,
  StatutBoutique.ARCHIVE,
  StatutBoutique.EN_ATTENTE,
]);

export const PLAN_DETAIL: Record<PlanAbonnement, string> = {
  [PlanAbonnement.ESSAI]: "14 jours pour découvrir",
  [PlanAbonnement.MENSUEL]: "30 jours",
  [PlanAbonnement.TRIMESTRIEL]: "90 jours",
  [PlanAbonnement.ANNUEL]: "365 jours",
};

/** Date au format attendu par un champ `date` (AAAA-MM-JJ, jour local). */
export function versChampDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Date de fin (AAAA-MM-JJ, jour local) à la durée du plan après `depuis`. */
export function dateFinPourPlan(plan: PlanAbonnement, depuis: Date = new Date()): string {
  return versChampDate(new Date(depuis.getFullYear(), depuis.getMonth(), depuis.getDate() + PLAN_DUREE_JOURS[plan]));
}

/**
 * Point de départ d'un renouvellement : la fin de l'abonnement en cours s'il court encore
 * (renouveler en avance ne fait pas perdre les jours restants), sinon aujourd'hui.
 */
export function debutRenouvellement(dateFinActuelle: string | null | undefined, now: Date = new Date()): Date {
  if (!dateFinActuelle) return now;
  const fin = new Date(dateFinActuelle);
  return fin.getTime() > now.getTime() ? fin : now;
}
