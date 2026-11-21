import { apiGet, apiPatch, apiPost } from "@/lib/api";
import type { Abonnement, Boutique, PlanAbonnement, StatutAbonnement } from "@/types";

export interface CreateAbonnementBody {
  boutiqueId: string;
  plan: PlanAbonnement;
  dateDebut?: string;
  /** AAAA-MM-JJ : la boutique garde l'accès jusqu'à la fin de ce jour-là. */
  dateFin: string;
  /** FCFA ; absent → tarif du plan (backend Abonnement::TARIFS_FCFA). */
  montant?: number;
  devise?: string;
  notes?: string;
  /** Lever aussi une suspension manuelle ou un archivage décidés par le Super Admin. */
  reactiver?: boolean;
}

export interface UpdateAbonnementBody {
  /** ANNULE = « supprimer » l'abonnement (gardé dans l'historique, ne compte plus dans les revenus). */
  statut?: StatutAbonnement;
  plan?: PlanAbonnement;
  /** AAAA-MM-JJ : prolonger ou raccourcir. */
  dateFin?: string;
  montant?: number | null;
  notes?: string | null;
}

/** Réponse des écritures : l'abonnement et la boutique avec son statut d'accès recalculé. */
export type AbonnementAvecBoutique = Abonnement & { boutique: Boutique };

export const getAbonnements = (params?: { boutiqueId?: string; statut?: StatutAbonnement }) =>
  apiGet<Abonnement[]>("/super-admin/abonnements", params);

export const createAbonnement = (body: CreateAbonnementBody) =>
  apiPost<AbonnementAvecBoutique, CreateAbonnementBody>("/super-admin/abonnements", body);

export const updateAbonnement = (id: string, body: UpdateAbonnementBody) =>
  apiPatch<AbonnementAvecBoutique, UpdateAbonnementBody>(`/super-admin/abonnements/${id}`, body);
