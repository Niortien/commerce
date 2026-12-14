"use client";

import { useSyncExternalStore } from "react";
import { getSaison, type Saison } from "@/lib/saison";

/** Revérifie la date chaque minute : bascule Noël → Nouvel An sans recharger la page. */
const RECHECK_MS = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, RECHECK_MS);
  return () => window.clearInterval(id);
}

const getSnapshot = (): Saison | null => getSaison();
/** Serveur et hydratation : aucune saison, donc HTML identique des deux côtés (pas d'écart d'hydratation). */
const getServerSnapshot = (): Saison | null => null;

/**
 * Saison courante (fuseau Africa/Abidjan). `null` côté serveur et au premier rendu,
 * puis la vraie valeur juste après l'hydratation. Valeur primitive : pas de rendu inutile.
 */
export function useSaison(): Saison | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
