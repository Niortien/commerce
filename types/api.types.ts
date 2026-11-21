export interface PageMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  pageCount?: number;
}

export interface ApiResponse<T> {
  data: T;
  meta: PageMeta;
  timestamp: string;
}

/** Enveloppe d'erreur du backend Laravel (App\Exceptions\Handler). */
export interface ApiErrorResponse {
  error?: { code?: string; message?: string | string[]; details?: Record<string, unknown> | null };
  path?: string;
  timestamp?: string;
  /** Anciennes réponses (format NestJS) encore lues par toAppError. */
  statusCode?: number;
  message?: string | string[];
  details?: Record<string, unknown>;
}

export interface AppError {
  /** Statut HTTP (503 quand le serveur n'a pas répondu). */
  code: number;
  message: string;
  /** Code métier du backend (ex. BOUTIQUE_ACCESS_SUSPENDED, ABONNEMENT_REQUIS, VALIDATION_ERROR). */
  errorCode?: string;
  details?: Record<string, unknown>;
  /** Le serveur n'a pas répondu (pas de réseau, délai dépassé) : la demande a pu arriver ou non. */
  reseau?: boolean;
}

import type { CauseSuspension, PlanAbonnement, StatutAbonnement, StatutBoutique, TypeCommerce } from "./enums";

export interface Boutique {
  id: string;
  nom: string;
  slug: string;
  adresse: string | null;
  ville: string | null;
  whatsapp: string | null;
  email: string | null;
  telephone: string | null;
  logoUrl: string | null;
  /** Vitrine en ligne publiée (page publique /boutique/{slug}). */
  vitrineActive?: boolean;
  isActive: boolean;
  statut: StatutBoutique;
  /** Renseignée quand statut = SUSPENDU (null sur les anciennes réponses). */
  suspensionCause?: CauseSuspension | null;
  /** Motif saisi par le Super Admin (suspension manuelle ou archivage). */
  suspensionMotif?: string | null;
  /** /boutiques/me uniquement : le stock et la caisse sont-ils utilisables maintenant ? */
  accesAutorise?: boolean;
  /** /boutiques/me uniquement : pourquoi l'accès est refusé, en clair (null si ouvert). */
  messageAcces?: string | null;
  /** Absent sur les boutiques créées avant les types de commerce : elles sont traitées comme VETEMENTS. */
  typeCommerce?: TypeCommerce | null;
  createdAt: string;
  updatedAt: string;
  /** Présent uniquement sur les endpoints qui l'incluent (ex: /boutiques/me, super-admin) */
  abonnementActif?: Abonnement | null;
  usersCount?: number;
  produitsCount?: number;
}

export interface Abonnement {
  id: string;
  boutiqueId: string;
  plan: PlanAbonnement;
  statut: StatutAbonnement;
  dateDebut: string;
  dateFin: string;
  montant: string | null;
  devise: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  boutique?: Boutique;
}

/** Ce qui serait supprimé avec la boutique (GET /super-admin/boutiques/:id → inventaire). */
export interface InventaireBoutique {
  produits: number;
  variantes: number;
  entrees: number;
  sorties: number;
  sessionsCaisse: number;
  utilisateurs: number;
  abonnements: number;
}

/** GET /super-admin/boutiques/:id : la boutique, tout son historique d'abonnements et ses admins. */
export interface BoutiqueDetail extends Boutique {
  abonnements: Abonnement[];
  admins: Array<{ id: string; email: string; createdAt: string }>;
  inventaire: InventaireBoutique;
}

/** DELETE /super-admin/boutiques/:id : suppression définitive, nombre de lignes supprimées par donnée. */
export interface SuppressionBoutiqueResultat {
  id: string;
  nom: string;
  supprime: Record<string, number>;
}
