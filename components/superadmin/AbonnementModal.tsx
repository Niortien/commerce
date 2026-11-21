"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Checkbox,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Spinner,
} from "@heroui/react";
import { IconCalendarPlus, IconTrash } from "@tabler/icons-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlanCards } from "@/components/superadmin/PlanCards";
import { StatusChip } from "@/components/common/StatusChip";
import { useSuperAdminBoutique } from "@/features/super-admin/query/superadmin-queries";
import { useCreateAbonnement, useUpdateAbonnement } from "@/features/super-admin/mutation/superadmin-mutations";
import {
  createAbonnementSchema,
  prolongerAbonnementSchema,
  type CreateAbonnementInput,
  type ProlongerAbonnementInput,
} from "@/lib/validators/superadmin.schema";
import {
  PLAN_LABEL,
  STATUT_BOUTIQUE_META,
  dateFinPourPlan,
  daysUntil,
  debutRenouvellement,
  formatDaysLeft,
  versChampDate,
} from "@/lib/subscription";
import { PLAN_PRIX_FCFA, formatFcfa } from "@/lib/pricing";
import { CauseSuspension, PlanAbonnement, StatutAbonnement, StatutBoutique, type Abonnement, type Boutique } from "@/types";

const STATUT_ABONNEMENT_LABEL: Record<StatutAbonnement, string> = {
  [StatutAbonnement.ACTIF]: "En cours",
  [StatutAbonnement.EXPIRE]: "Terminé",
  [StatutAbonnement.SUSPENDU]: "Suspendu",
  [StatutAbonnement.ANNULE]: "Annulé",
};

interface AbonnementModalProps {
  boutique: Boutique | null;
  onClose: () => void;
}

/** La boutique a été fermée par une décision du Super Admin : un renouvellement ne la rouvre que si on le demande. */
function fermeeManuellement(b: Boutique): boolean {
  return (
    b.statut === StatutBoutique.ARCHIVE ||
    (b.statut === StatutBoutique.SUSPENDU && b.suspensionCause !== CauseSuspension.ABONNEMENT_EXPIRE)
  );
}

function dateCourte(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR");
}

/**
 * Abonnement d'une boutique : renouveler / changer de plan, prolonger l'abonnement en cours,
 * le supprimer (annulation gardée dans l'historique). Chaque action est relue depuis le serveur.
 */
export function AbonnementModal({ boutique, onClose }: AbonnementModalProps) {
  const isOpen = boutique !== null;
  const { data: detailRes, isLoading: detailLoading } = useSuperAdminBoutique(boutique?.id ?? "");
  const detail = detailRes?.data;
  // L'état serveur le plus récent (relu après chaque action) prime sur la carte de la liste.
  const courante: Boutique | null = detail ?? boutique;
  const abonnementActif: Abonnement | null = courante?.abonnementActif ?? null;
  const historique = detail?.abonnements ?? [];

  const createMutation = useCreateAbonnement();
  const updateMutation = useUpdateAbonnement();
  const [confirmerSuppression, setConfirmerSuppression] = useState(false);

  const form = useForm<CreateAbonnementInput>({ resolver: zodResolver(createAbonnementSchema) });
  const prolongerForm = useForm<ProlongerAbonnementInput>({ resolver: zodResolver(prolongerAbonnementSchema) });

  // Pré-remplissage à l'ouverture : on part de la fin de l'abonnement en cours s'il court encore.
  useEffect(() => {
    if (!boutique) return;
    const plan = boutique.abonnementActif?.plan && boutique.abonnementActif.plan !== PlanAbonnement.ESSAI
      ? boutique.abonnementActif.plan
      : PlanAbonnement.MENSUEL;
    const depuis = debutRenouvellement(boutique.abonnementActif?.dateFin);
    form.reset({
      boutiqueId: boutique.id,
      plan,
      dateFin: dateFinPourPlan(plan, depuis),
      montant: PLAN_PRIX_FCFA[plan],
      reactiver: fermeeManuellement(boutique),
    });
    const actuel = boutique.abonnementActif;
    const finActuelle = actuel ? new Date(actuel.dateFin) : null;
    prolongerForm.reset({
      // Encore en cours : on part de sa date de fin ; terminé : une durée de plan à partir d'aujourd'hui.
      dateFin: actuel && finActuelle
        ? finActuelle.getTime() > Date.now() ? versChampDate(finActuelle) : dateFinPourPlan(actuel.plan)
        : "",
    });
    setConfirmerSuppression(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement à l'ouverture pour une boutique donnée
  }, [boutique?.id]);

  if (!boutique || !courante) return null;

  const meta = STATUT_BOUTIQUE_META[courante.statut];
  const enAttente = courante.statut === StatutBoutique.EN_ATTENTE;
  const proposerReactivation = fermeeManuellement(courante);

  const onRenouveler = form.handleSubmit(async (data) => {
    try {
      await createMutation.mutateAsync({ ...data, reactiver: proposerReactivation ? data.reactiver ?? false : undefined });
      onClose();
    } catch {
      // Message déjà affiché par la mutation ; la fenêtre reste ouverte pour corriger.
    }
  });

  const onProlonger = prolongerForm.handleSubmit(async ({ dateFin }) => {
    if (!abonnementActif) return;
    try {
      await updateMutation.mutateAsync({ id: abonnementActif.id, body: { dateFin } });
    } catch {
      // idem
    }
  });

  async function supprimerAbonnement() {
    if (!abonnementActif) return;
    try {
      await updateMutation.mutateAsync({ id: abonnementActif.id, body: { statut: StatutAbonnement.ANNULE } });
      setConfirmerSuppression(false);
    } catch {
      // idem
    }
  }

  const joursRestants = abonnementActif ? daysUntil(abonnementActif.dateFin) : null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollBehavior="inside">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <span>{enAttente ? "Confirmer le paiement" : "Abonnement"} — {courante.nom}</span>
          <span className="flex items-center gap-2 text-xs font-normal text-text-muted">
            Accès actuel : <StatusChip label={meta.label} tone={meta.tone} icon={meta.icon} />
          </span>
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col gap-5">
            {courante.suspensionMotif && courante.statut === StatutBoutique.SUSPENDU && (
              <p className="rounded-md bg-out-dim p-3 text-sm text-out-text">Motif de la suspension : {courante.suspensionMotif}</p>
            )}

            {/* Abonnement en cours : prolonger ou supprimer */}
            <section aria-labelledby="abonnement-en-cours" className="flex flex-col gap-3 rounded-lg border border-border p-3">
              <h3 id="abonnement-en-cours" className="text-sm font-semibold text-text">Abonnement en cours</h3>
              {abonnementActif ? (
                <>
                  <p className="text-sm text-text">
                    <span className="font-semibold">{PLAN_LABEL[abonnementActif.plan]}</span> du {dateCourte(abonnementActif.dateDebut)} au{" "}
                    {dateCourte(abonnementActif.dateFin)} ·{" "}
                    <span className={joursRestants !== null && joursRestants < 0 ? "text-out-text" : "text-text-muted"}>
                      {formatDaysLeft(joursRestants ?? 0)}
                    </span>
                    {abonnementActif.montant !== null && (
                      <span className="text-text-muted"> · {formatFcfa(Number(abonnementActif.montant))}</span>
                    )}
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                    <Input
                      label="Nouvelle date de fin"
                      type="date"
                      variant="bordered"
                      size="sm"
                      isInvalid={!!prolongerForm.formState.errors.dateFin}
                      errorMessage={prolongerForm.formState.errors.dateFin?.message}
                      description="L'accès est garanti jusqu'à la fin de ce jour."
                      {...prolongerForm.register("dateFin")}
                    />
                    <Button
                      variant="bordered"
                      className="min-h-11 shrink-0 font-semibold"
                      isLoading={updateMutation.isPending && !confirmerSuppression}
                      onPress={() => void onProlonger()}
                      startContent={<IconCalendarPlus size={16} aria-hidden />}
                    >
                      Prolonger
                    </Button>
                  </div>
                  {confirmerSuppression ? (
                    <div role="alert" className="flex flex-col gap-2 rounded-md bg-out-dim p-3 text-sm text-out-text">
                      <p>
                        Supprimer cet abonnement ? Il sera annulé (gardé dans l&apos;historique, sans compter dans les revenus).
                        Sans autre abonnement, la boutique perd aussitôt l&apos;accès au stock et à la caisse.
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="flat" onPress={() => setConfirmerSuppression(false)} isDisabled={updateMutation.isPending}>
                          Garder
                        </Button>
                        <Button
                          size="sm"
                          className="bg-[var(--color-out)] font-semibold text-white"
                          isLoading={updateMutation.isPending}
                          onPress={() => void supprimerAbonnement()}
                        >
                          Supprimer l&apos;abonnement
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="light"
                      className="min-h-11 self-start text-[var(--color-out)]"
                      startContent={<IconTrash size={16} aria-hidden />}
                      onPress={() => setConfirmerSuppression(true)}
                    >
                      Supprimer l&apos;abonnement
                    </Button>
                  )}
                </>
              ) : (
                <p className="text-sm text-text-muted">
                  {enAttente ? "Paiement attendu : enregistrez le plan réglé ci-dessous." : "Aucun abonnement en cours."}
                </p>
              )}
            </section>

            {/* Renouvellement / changement de plan */}
            <section aria-labelledby="nouvel-abonnement" className="flex flex-col gap-3">
              <h3 id="nouvel-abonnement" className="text-sm font-semibold text-text">
                {abonnementActif ? "Renouveler ou changer de plan" : "Nouvel abonnement"}
              </h3>
              <Controller
                name="plan"
                control={form.control}
                render={({ field }) => (
                  <PlanCards
                    value={field.value}
                    onChange={(plan) => {
                      field.onChange(plan);
                      form.setValue("dateFin", dateFinPourPlan(plan, debutRenouvellement(abonnementActif?.dateFin)));
                      form.setValue("montant", PLAN_PRIX_FCFA[plan]);
                    }}
                  />
                )}
              />
              <Input
                label="Date de fin"
                type="date"
                variant="bordered"
                isInvalid={!!form.formState.errors.dateFin}
                errorMessage={form.formState.errors.dateFin?.message}
                description={abonnementActif && joursRestants !== null && joursRestants > 0 ? "Calculée depuis la fin de l'abonnement en cours : les jours restants ne sont pas perdus." : undefined}
                {...form.register("dateFin")}
              />
              <Input
                label="Montant (FCFA)"
                type="number"
                variant="bordered"
                isInvalid={!!form.formState.errors.montant}
                errorMessage={form.formState.errors.montant?.message}
                description="Pré-rempli selon le tarif du plan, modifiable (remise, geste commercial)"
                {...form.register("montant")}
              />
              <Input label="Notes" variant="bordered" {...form.register("notes")} />
              {proposerReactivation && (
                <Controller
                  name="reactiver"
                  control={form.control}
                  render={({ field }) => (
                    <Checkbox isSelected={field.value ?? false} onValueChange={field.onChange}>
                      <span className="text-sm">
                        Réactiver l&apos;accès de la boutique ({meta.label.toLowerCase()} par décision du Super Admin)
                      </span>
                    </Checkbox>
                  )}
                />
              )}
            </section>

            {/* Historique */}
            <section aria-labelledby="historique-abonnements" className="flex flex-col gap-2">
              <h3 id="historique-abonnements" className="text-sm font-semibold text-text">Historique</h3>
              {detailLoading ? (
                <Spinner size="sm" aria-label="Chargement de l'historique" />
              ) : historique.length === 0 ? (
                <p className="text-sm text-text-muted">Aucun abonnement enregistré.</p>
              ) : (
                <ul className="flex flex-col divide-y divide-border rounded-lg border border-border text-sm">
                  {historique.slice(0, 6).map((a) => (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                      <span className="text-text">
                        {PLAN_LABEL[a.plan]} · {dateCourte(a.dateDebut)} → {dateCourte(a.dateFin)}
                      </span>
                      <span className="text-xs text-text-muted">
                        {a.montant !== null ? `${formatFcfa(Number(a.montant))} · ` : ""}
                        {STATUT_ABONNEMENT_LABEL[a.statut]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={onClose}>Fermer</Button>
          <Button className="bg-accent text-white" isLoading={createMutation.isPending} onPress={() => void onRenouveler()}>
            {enAttente ? "Confirmer et activer" : abonnementActif ? "Enregistrer le renouvellement" : "Enregistrer l'abonnement"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
