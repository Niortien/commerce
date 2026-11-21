import { z } from "zod";
import { PlanAbonnement, StatutAbonnement, StatutBoutique, TypeCommerce } from "@/types";

export const registerBoutiqueSchema = z.object({
  typeCommerce: z.nativeEnum(TypeCommerce, {
    errorMap: () => ({ message: "Choisissez le type de commerce" }),
  }),
  nom: z.string().min(2, "Nom requis"),
  ville: z.string().optional(),
  adresse: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  telephone: z.string().optional(),
  adminEmail: z.string().email("Email invalide"),
  adminPassword: z.string().min(8, "8 caractères minimum"),
  plan: z.nativeEnum(PlanAbonnement).default(PlanAbonnement.ESSAI),
  dureeJours: z.coerce.number().int().min(1).optional(),
});
export type RegisterBoutiqueInput = z.infer<typeof registerBoutiqueSchema>;

export const changerTypeCommerceSchema = z.object({
  typeCommerce: z.nativeEnum(TypeCommerce),
});
export type ChangerTypeCommerceInput = z.infer<typeof changerTypeCommerceSchema>;

export const changerStatutBoutiqueSchema = z.object({
  statut: z.nativeEnum(StatutBoutique),
  motif: z.string().optional(),
});
export type ChangerStatutBoutiqueInput = z.infer<typeof changerStatutBoutiqueSchema>;

/** AAAA-MM-JJ d'aujourd'hui (jour local), pour refuser une date de fin déjà passée avant l'envoi. */
function aujourdhui(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const dateFinFuture = z
  .string()
  .min(1, "Date de fin requise")
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide")
  .refine((valeur) => valeur >= aujourdhui(), "La date de fin ne peut pas être passée");

export const createAbonnementSchema = z.object({
  boutiqueId: z.string().min(1),
  plan: z.nativeEnum(PlanAbonnement),
  dateFin: dateFinFuture,
  montant: z.coerce.number().min(0, "Montant positif").optional(),
  devise: z.string().optional(),
  notes: z.string().optional(),
  /** Lever aussi une suspension manuelle ou un archivage. */
  reactiver: z.boolean().optional(),
});
export type CreateAbonnementInput = z.infer<typeof createAbonnementSchema>;

export const updateAbonnementSchema = z.object({
  statut: z.nativeEnum(StatutAbonnement).optional(),
  dateFin: z.string().optional(),
  montant: z.coerce.number().min(0).optional(),
  notes: z.string().optional(),
});
export type UpdateAbonnementInput = z.infer<typeof updateAbonnementSchema>;

/** Prolonger (ou raccourcir) l'abonnement en cours. */
export const prolongerAbonnementSchema = z.object({
  dateFin: dateFinFuture,
});
export type ProlongerAbonnementInput = z.infer<typeof prolongerAbonnementSchema>;

export const createSuperAdminUserSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "8 caractères minimum"),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "CAISSIER"]),
  telephone: z.string().optional(),
  boutiqueId: z.string().nullable().optional(),
});
export type CreateSuperAdminUserInput = z.infer<typeof createSuperAdminUserSchema>;
