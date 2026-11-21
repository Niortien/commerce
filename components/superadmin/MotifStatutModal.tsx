"use client";

import { useEffect, useState } from "react";
import { Button, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useChangerStatutBoutique } from "@/features/super-admin/mutation/superadmin-mutations";
import { StatutBoutique, type Boutique } from "@/types";

export interface ChangementStatut {
  boutique: Boutique;
  statut: StatutBoutique.SUSPENDU | StatutBoutique.ARCHIVE;
}

interface MotifStatutModalProps {
  changement: ChangementStatut | null;
  onClose: () => void;
}

/**
 * Suspendre ou archiver : le motif saisi est montré à l'admin et aux caissiers de la boutique
 * (bannière et refus de la caisse), pour qu'ils sachent pourquoi et quoi faire.
 */
export function MotifStatutModal({ changement, onClose }: MotifStatutModalProps) {
  const [motif, setMotif] = useState("");
  const statutMutation = useChangerStatutBoutique();

  useEffect(() => {
    setMotif("");
  }, [changement?.boutique.id, changement?.statut]);

  if (!changement) return null;
  const { boutique, statut } = changement;
  const suspension = statut === StatutBoutique.SUSPENDU;

  async function confirmer() {
    try {
      await statutMutation.mutateAsync({ id: boutique.id, statut, motif: motif.trim() || undefined });
      onClose();
    } catch {
      // Message déjà affiché par la mutation.
    }
  }

  return (
    <Modal isOpen onClose={onClose} size="sm" classNames={{ wrapper: "z-[1100]", backdrop: "z-[1050]" }}>
      <ModalContent>
        <ModalHeader>
          {suspension ? "Suspendre" : "Archiver"} « {boutique.nom} »
        </ModalHeader>
        <ModalBody>
          <p className="text-sm text-text-muted">
            {suspension
              ? "Le stock et la caisse seront bloqués tout de suite. La suspension reste en place même si l'abonnement est renouvelé, jusqu'à ce que vous réactiviez la boutique."
              : "La boutique est fermée mais toutes ses données sont gardées. Vous pourrez la rouvrir plus tard."}
          </p>
          <Input
            label="Motif (montré à la boutique)"
            placeholder={suspension ? "Ex. : paiement de novembre non reçu" : "Ex. : commerce fermé"}
            variant="bordered"
            value={motif}
            onValueChange={setMotif}
            maxLength={255}
          />
        </ModalBody>
        <ModalFooter className="gap-3">
          <Button variant="flat" className="flex-1" onPress={onClose} isDisabled={statutMutation.isPending}>
            Annuler
          </Button>
          <Button
            className="flex-1 bg-[var(--color-out)] font-semibold text-white"
            isLoading={statutMutation.isPending}
            onPress={() => void confirmer()}
          >
            {suspension ? "Suspendre" : "Archiver"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
