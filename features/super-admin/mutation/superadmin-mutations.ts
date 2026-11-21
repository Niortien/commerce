"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { StatutBoutique, type AppError, type TypeCommerce } from "@/types";
import { COMMERCE_PROFILES } from "@/lib/commerce";
import { messageErreur } from "@/lib/api";
import { STATUT_BOUTIQUE_META } from "@/lib/subscription";
import {
  changerStatutBoutique,
  deleteSuperAdminBoutique,
  registerBoutique,
  updateSuperAdminBoutique,
} from "../api/superadmin-boutiques-api";
import { createAbonnement, updateAbonnement, type UpdateAbonnementBody } from "../api/superadmin-abonnements-api";
import {
  createSuperAdminUser,
  deleteSuperAdminUser,
  updateSuperAdminUser,
} from "../api/superadmin-users-api";

type QC = ReturnType<typeof useQueryClient>;

/** Liste, détail (même préfixe) et vues qui en dépendent : relues après chaque action sur une boutique. */
async function invalidateBoutiques(qc: QC): Promise<void> {
  await Promise.all([
    qc.invalidateQueries({ queryKey: ["super-admin", "boutiques"] }),
    qc.invalidateQueries({ queryKey: ["super-admin", "audit"] }),
  ]);
}

async function invalidateAbonnements(qc: QC): Promise<void> {
  await Promise.all([
    qc.invalidateQueries({ queryKey: ["super-admin", "abonnements"] }),
    qc.invalidateQueries({ queryKey: ["super-admin", "revenus"] }),
    invalidateBoutiques(qc),
  ]);
}

/** Toast d'erreur avec la raison donnée par le backend (409/422 compris), jamais silencieux. */
function toastErreur(repli: string) {
  return (error: AppError) => toast.error(messageErreur(error, repli));
}

export function useRegisterBoutique() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: registerBoutique,
    onSuccess: async () => {
      await invalidateBoutiques(qc);
      toast.success("Boutique inscrite avec succès");
    },
    onError: toastErreur("Erreur lors de l'inscription de la boutique"),
  });
}

export function useUpdateSuperAdminBoutique() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: Parameters<typeof updateSuperAdminBoutique>[1] }) =>
      updateSuperAdminBoutique(id, body),
    onSuccess: async () => {
      await invalidateBoutiques(qc);
      toast.success("Boutique mise à jour");
    },
    onError: toastErreur("Erreur lors de la mise à jour"),
  });
}

/** Seul le Super Admin change le type de commerce : les pages et le vocabulaire de la boutique suivent. */
export function useChangerTypeCommerce() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, typeCommerce }: { id: string; typeCommerce: TypeCommerce }) =>
      updateSuperAdminBoutique(id, { typeCommerce }),
    onSuccess: async (_res, { typeCommerce }) => {
      await invalidateBoutiques(qc);
      toast.success(`Type de commerce changé : ${COMMERCE_PROFILES[typeCommerce].label}`);
    },
    onError: toastErreur("Le type de commerce n'a pas pu être changé"),
  });
}

/**
 * Activer / suspendre / archiver. Le backend refuse (409 ABONNEMENT_REQUIS) de réactiver une boutique
 * sans abonnement en cours : le message l'explique au lieu d'un retour en arrière silencieux.
 */
export function useChangerStatutBoutique() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, statut, motif }: { id: string; statut: StatutBoutique; motif?: string }) =>
      changerStatutBoutique(id, statut, motif),
    onSuccess: async ({ data }) => {
      await invalidateBoutiques(qc);
      toast.success(`« ${data.nom} » : ${STATUT_BOUTIQUE_META[data.statut].label.toLowerCase()}`);
    },
    onError: async (error: AppError) => {
      // L'écran relit l'état réel : le sélecteur ne reste pas sur une valeur refusée.
      await invalidateBoutiques(qc);
      toast.error(messageErreur(error, "Erreur lors du changement de statut"));
    },
  });
}

export function useDeleteSuperAdminBoutique() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, confirmation }: { id: string; confirmation: string }) => deleteSuperAdminBoutique(id, confirmation),
    onSuccess: async ({ data }) => {
      qc.removeQueries({ queryKey: ["super-admin", "boutiques", data.id] });
      await Promise.all([
        invalidateAbonnements(qc),
        qc.invalidateQueries({ queryKey: ["super-admin", "users"] }),
      ]);
      const produits = data.supprime.produits ?? 0;
      const comptes = data.supprime.utilisateurs ?? 0;
      toast.success(`« ${data.nom} » supprimée définitivement (${produits} produit(s), ${comptes} compte(s))`);
    },
    onError: toastErreur("La boutique n'a pas pu être supprimée"),
  });
}

export function useCreateAbonnement() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAbonnement,
    onSuccess: async ({ data }) => {
      await invalidateAbonnements(qc);
      const statut = data.boutique.statut;
      if (statut === StatutBoutique.SUSPENDU || statut === StatutBoutique.ARCHIVE) {
        toast(`Abonnement enregistré. « ${data.boutique.nom} » reste ${STATUT_BOUTIQUE_META[statut].label.toLowerCase()} : cochez « Réactiver » pour rouvrir l'accès.`, {
          duration: 6000,
        });
        return;
      }
      toast.success(`Abonnement enregistré : « ${data.boutique.nom} » est ${STATUT_BOUTIQUE_META[statut].label.toLowerCase()}`);
    },
    onError: toastErreur("Erreur lors de l'enregistrement de l'abonnement"),
  });
}

export function useUpdateAbonnement() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateAbonnementBody }) => updateAbonnement(id, body),
    onSuccess: async ({ data }, { body }) => {
      await invalidateAbonnements(qc);
      const action = body.statut === "ANNULE" ? "Abonnement supprimé (annulé)" : "Abonnement mis à jour";
      toast.success(`${action} — « ${data.boutique.nom} » : ${STATUT_BOUTIQUE_META[data.boutique.statut].label.toLowerCase()}`);
    },
    onError: toastErreur("Erreur lors de la mise à jour de l'abonnement"),
  });
}

export function useCreateSuperAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createSuperAdminUser,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["super-admin", "users"] });
      toast.success("Utilisateur créé");
    },
    onError: toastErreur("Erreur lors de la création"),
  });
}

export function useUpdateSuperAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: Parameters<typeof updateSuperAdminUser>[1] }) =>
      updateSuperAdminUser(id, body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["super-admin", "users"] });
      toast.success("Utilisateur mis à jour");
    },
    onError: toastErreur("Erreur lors de la mise à jour"),
  });
}

export function useDeleteSuperAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteSuperAdminUser,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["super-admin", "users"] });
      toast.success("Utilisateur supprimé");
    },
    onError: toastErreur("Erreur lors de la suppression"),
  });
}
