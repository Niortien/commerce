"use client";

import { SaisonCoucou } from "@/components/common/saison/SaisonCoucou";
import { SaisonTraineau } from "@/components/common/saison/SaisonTraineau";

/**
 * Les fêtes sur l'enseigne. Noël : le traîneau la traverse et le Père Noël passe la tête au bord droit.
 * Nouvel An : un fêtard lance « Bonne année ! » (ballons et feux d'artifice : voir `VitrineSaisonMur`).
 * Tout reste dans l'enseigne (parent `relative`, débordement coupé) : en parcourant les articles, rien ne passe
 * devant les filtres ni devant les boutons « + ». Jamais cliquable ; rien hors des fêtes.
 */
export function VitrineSaisonDecor() {
  return (
    <>
      <SaisonTraineau className="absolute inset-x-0 top-20 z-10 h-24 md:h-32" />
      <SaisonCoucou className="bottom-6 z-10" />
    </>
  );
}
