"use client";

import { SaisonPereNoelCoucou } from "./SaisonPereNoelCoucou";
import { SaisonTraineau } from "./SaisonTraineau";

/**
 * Noël sur l'enseigne : le traîneau la traverse et le Père Noël passe la tête au bord droit.
 * Ils restent dans l'enseigne (parent `relative`, débordement coupé) : en parcourant les articles, rien ne passe
 * devant les filtres ni devant les boutons « + ». Sous la barre de filtres collante ; jamais cliquable ; rien hors Noël.
 */
export function VitrineSaisonDecor() {
  return (
    <>
      <SaisonTraineau className="absolute inset-x-0 top-20 z-10 h-24 md:h-32" />
      <SaisonPereNoelCoucou className="bottom-6 z-10" />
    </>
  );
}
