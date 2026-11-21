"use client";

import { Button, Spinner } from "@heroui/react";
import { IconLock, IconRefresh, IconSunHigh } from "@tabler/icons-react";
import { PageHero } from "@/components/common/PageHero";
import { useActiveSession } from "@/features/caisse/query/caisse-queries";
import { useOuvrirSession } from "@/features/caisse/mutation/caisse-mutations";
import { estAccesBoutiqueRefuse, messageErreur } from "@/lib/api";

interface SessionGuardProps {
  children: React.ReactNode;
}

/** Raison affichée quand la caisse ne peut pas s'ouvrir : celle du serveur, pas une supposition. */
function raisonEchec(error: unknown): string {
  if (typeof error === "object" && error !== null && "reseau" in error && (error as { reseau?: boolean }).reseau) {
    return "Connexion impossible. Vérifiez votre connexion internet puis réessayez.";
  }
  return messageErreur(error, "Impossible d'ouvrir la caisse. Réessayez dans un instant.");
}

export function SessionGuard({ children }: SessionGuardProps) {
  const { data, isLoading, isError, error, refetch, isFetching } = useActiveSession();
  const openMutation = useOuvrirSession();
  const activeSession = data?.data ?? null;

  if (isLoading) {
    return (
      <div role="status" className="flex h-32 items-center justify-center gap-3">
        <Spinner color="primary" size="sm" />
        <p className="text-sm text-text-muted">Chargement de la caisse…</p>
      </div>
    );
  }

  // Boutique suspendue / expirée / archivée : le backend refuse la caisse, on dit pourquoi.
  const refus = estAccesBoutiqueRefuse(error) ? error : estAccesBoutiqueRefuse(openMutation.error) ? openMutation.error : null;
  if (refus) {
    return (
      <PageHero
        tone="out"
        icon={IconLock}
        eyebrow="Caisse indisponible"
        title="La caisse est bloquée"
        description={refus.message}
      />
    );
  }

  if (isError && !activeSession) {
    return (
      <PageHero
        tone="out"
        icon={IconLock}
        eyebrow="Caisse indisponible"
        title="L'état de la caisse n'a pas pu être lu"
        description={raisonEchec(error)}
        actions={
          <Button
            variant="bordered"
            className="min-h-11 font-semibold"
            isLoading={isFetching}
            onPress={() => void refetch()}
            startContent={<IconRefresh size={18} aria-hidden />}
          >
            Réessayer
          </Button>
        }
      />
    );
  }

  if (!activeSession) {
    return (
      <PageHero
        tone="in"
        icon={IconSunHigh}
        eyebrow="Caisse fermée"
        title="Prêt pour la journée ?"
        description="Aucune session de caisse n'est ouverte. Ouvrez-la pour enregistrer les ventes de l'équipe."
        actions={
          <Button
            size="lg"
            className="bg-in font-semibold text-white"
            isLoading={openMutation.isPending}
            onPress={() => openMutation.mutate({ montantOuverture: "0" })}
          >
            Commencer la journée
          </Button>
        }
      >
        {openMutation.isError && (
          <p role="alert" className="text-sm text-out-text">
            {raisonEchec(openMutation.error)}
          </p>
        )}
      </PageHero>
    );
  }

  return <>{children}</>;
}
