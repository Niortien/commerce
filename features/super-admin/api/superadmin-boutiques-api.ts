import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api";
import type {
  Boutique,
  BoutiqueDetail,
  PlanAbonnement,
  StatutBoutique,
  SuppressionBoutiqueResultat,
  TypeCommerce,
} from "@/types";

export interface RegisterBoutiqueBody {
  nom: string;
  adresse?: string;
  ville?: string;
  whatsapp?: string;
  email?: string;
  telephone?: string;
  adminEmail: string;
  adminPassword: string;
  typeCommerce: TypeCommerce;
  plan?: PlanAbonnement;
  dureeJours?: number;
}

export interface UpdateBoutiqueBody {
  nom?: string;
  adresse?: string;
  ville?: string;
  whatsapp?: string;
  email?: string;
  telephone?: string;
  logoUrl?: string;
  /** Réservé au Super Admin : change les pages et le vocabulaire de la boutique. */
  typeCommerce?: TypeCommerce;
}

export type SuperAdminBoutiquesFilters = {
  statut?: StatutBoutique;
  search?: string;
  typeCommerce?: TypeCommerce;
};

export const getSuperAdminBoutiques = (params?: SuperAdminBoutiquesFilters) =>
  apiGet<Boutique[]>("/super-admin/boutiques", params);

export const getSuperAdminBoutique = (id: string) =>
  apiGet<BoutiqueDetail>(`/super-admin/boutiques/${id}`);

export const registerBoutique = (body: RegisterBoutiqueBody) =>
  apiPost<{ boutique: Boutique }, RegisterBoutiqueBody>("/super-admin/boutiques", body);

export const updateSuperAdminBoutique = (id: string, body: UpdateBoutiqueBody) =>
  apiPatch<Boutique, UpdateBoutiqueBody>(`/super-admin/boutiques/${id}`, body);

export const changerStatutBoutique = (id: string, statut: StatutBoutique, motif?: string) =>
  apiPatch<Boutique, { statut: StatutBoutique; motif?: string }>(`/super-admin/boutiques/${id}/statut`, { statut, motif });

/**
 * Suppression DÉFINITIVE de la boutique et de toutes ses données (produits, stock, ventes, caisse,
 * comptes…). `confirmation` doit être le nom exact de la boutique, sinon le backend répond 422.
 */
export const deleteSuperAdminBoutique = (id: string, confirmation: string) =>
  apiDelete<SuppressionBoutiqueResultat, { confirmation: string }>(`/super-admin/boutiques/${id}`, { confirmation });
