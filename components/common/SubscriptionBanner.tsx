"use client";

import { IconAlertTriangle, IconClockHour4 } from "@tabler/icons-react";
import { useMyBoutique } from "@/features/boutiques/query/boutiques-queries";
import { STATUTS_BLOQUES, daysUntil, formatDaysLeft } from "@/lib/subscription";
import { CauseSuspension, StatutBoutique } from "@/types";

const EXPIRY_WARNING_DAYS = 7;

/**
 * Bannière visible par l'ADMIN et le CAISSIER :
 * - accès bloqué (suspendu, expiré, archivé, en attente) → la raison exacte donnée par le backend
 *   (/boutiques/me reste lisible même quand la boutique est bloquée) ;
 * - abonnement (ou essai) qui se termine dans moins de 7 jours → rappel avant le blocage.
 */
export function SubscriptionBanner() {
  const { data } = useMyBoutique();
  const boutique = data?.data;
  if (!boutique) return null;

  const bloquee = boutique.accesAutorise === false || STATUTS_BLOQUES.has(boutique.statut);
  if (bloquee) {
    const titre =
      boutique.statut === StatutBoutique.SUSPENDU && boutique.suspensionCause === CauseSuspension.ABONNEMENT_EXPIRE
        ? "Abonnement terminé."
        : boutique.statut === StatutBoutique.EN_ATTENTE
          ? "Boutique en attente d'activation."
          : boutique.statut === StatutBoutique.ARCHIVE
            ? "Boutique fermée."
            : "Accès suspendu.";
    const detail =
      boutique.messageAcces ??
      "L'abonnement de votre boutique est expiré ou le compte est désactivé : les actions de stock et de caisse sont bloquées. Contactez le support pour régulariser.";

    return (
      <div role="alert" className="flex items-start gap-2 border-b border-out-line bg-out-dim px-4 py-2.5 text-sm text-out-text">
        <IconAlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden />
        <span>
          <strong className="font-semibold">{titre}</strong> {detail}
        </span>
      </div>
    );
  }

  const abonnement = boutique.abonnementActif;
  const days = abonnement ? daysUntil(abonnement.dateFin) : null;
  if (days === null || days > EXPIRY_WARNING_DAYS) return null;

  const isEssai = boutique.statut === StatutBoutique.ESSAI;
  return (
    <div role="status" className="flex items-start gap-2 border-b border-return-line bg-return-dim px-4 py-2.5 text-sm text-return-text">
      <IconClockHour4 size={18} className="mt-0.5 shrink-0" aria-hidden />
      <span>
        <strong className="font-semibold">{isEssai ? "Votre essai se termine bientôt" : "Votre abonnement se termine bientôt"}</strong>{" "}
        — {formatDaysLeft(days).toLowerCase()}. Contactez le support pour le renouveler et éviter toute interruption.
      </span>
    </div>
  );
}
