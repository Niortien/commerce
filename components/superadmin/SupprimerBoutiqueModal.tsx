"use client";

import { useEffect, useState } from "react";
import { Button, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Spinner } from "@heroui/react";
import { IconAlertTriangle } from "@tabler/icons-react";
import { useSuperAdminBoutique } from "@/features/super-admin/query/superadmin-queries";
import { useDeleteSuperAdminBoutique } from "@/features/super-admin/mutation/superadmin-mutations";
import type { Boutique, InventaireBoutique } from "@/types";

interface SupprimerBoutiqueModalProps {
  boutique: Boutique | null;
  onClose: () => void;
}

const LIBELLES: Array<[keyof InventaireBoutique, string]> = [
  ["produits", "produit(s)"],
  ["variantes", "variante(s) en stock"],
  ["entrees", "entrée(s) de stock"],
  ["sorties", "vente(s) / sortie(s)"],
  ["sessionsCaisse", "session(s) de caisse"],
  ["utilisateurs", "compte(s) admin et caissiers"],
  ["abonnements", "abonnement(s)"],
];

/**
 * Suppression DÉFINITIVE d'une boutique et de toutes ses données. Le Super Admin voit ce qui sera
 * effacé et doit recopier le nom de la boutique (le backend refuse sinon, 422). Pour garder
 * l'historique, il archive plutôt la boutique depuis son statut.
 */
export function SupprimerBoutiqueModal({ boutique, onClose }: SupprimerBoutiqueModalProps) {
  const [saisie, setSaisie] = useState("");
  const deleteMutation = useDeleteSuperAdminBoutique();
  const { data: detailRes, isLoading } = useSuperAdminBoutique(boutique?.id ?? "");
  const inventaire = detailRes?.data.inventaire;

  useEffect(() => {
    setSaisie("");
    deleteMutation.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- remise à zéro à chaque nouvelle boutique
  }, [boutique?.id]);

  if (!boutique) return null;

  const nomConfirme = saisie.trim().toLowerCase() === boutique.nom.trim().toLowerCase();

  async function supprimer() {
    if (!boutique || !nomConfirme) return;
    try {
      await deleteMutation.mutateAsync({ id: boutique.id, confirmation: saisie.trim() });
      onClose();
    } catch {
      // Message déjà affiché par la mutation (toast) et rappelé ci-dessous ; la fenêtre reste ouverte.
    }
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="md"
      isDismissable={!deleteMutation.isPending}
      classNames={{ wrapper: "z-[1100]", backdrop: "z-[1050]" }}
    >
      <ModalContent>
        <ModalHeader className="flex items-center gap-2 text-[var(--color-out)]">
          <IconAlertTriangle size={20} aria-hidden />
          Supprimer définitivement « {boutique.nom} »
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-text">
              Toutes les données de la boutique seront effacées, sans retour possible :
            </p>
            {isLoading ? (
              <Spinner size="sm" aria-label="Calcul des données concernées" />
            ) : inventaire ? (
              <ul className="grid grid-cols-1 gap-1 rounded-md bg-out-dim p-3 text-out-text sm:grid-cols-2">
                {LIBELLES.map(([cle, libelle]) => (
                  <li key={cle}>
                    <strong className="font-semibold">{inventaire[cle]}</strong> {libelle}
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="text-text-muted">
              Les comptes de la boutique ne pourront plus se connecter. Pour garder l&apos;historique, choisissez plutôt le statut
              « Archivée ».
            </p>
            <Input
              label={`Recopiez le nom de la boutique : ${boutique.nom}`}
              variant="bordered"
              value={saisie}
              onValueChange={setSaisie}
              autoComplete="off"
              isInvalid={deleteMutation.isError}
              errorMessage={deleteMutation.error?.message}
            />
          </div>
        </ModalBody>
        <ModalFooter className="gap-3">
          <Button variant="flat" className="flex-1" onPress={onClose} isDisabled={deleteMutation.isPending}>
            Annuler
          </Button>
          <Button
            className="flex-1 bg-[var(--color-out)] font-semibold text-white"
            isLoading={deleteMutation.isPending}
            isDisabled={!nomConfirme || deleteMutation.isPending}
            onPress={() => void supprimer()}
          >
            Supprimer définitivement
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
