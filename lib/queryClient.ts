import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { estAccesBoutiqueRefuse } from "@/lib/api";
import type { AppError } from "@/types";

const CLE_MA_BOUTIQUE = ["boutiques", "me"] as const;

function estErreurClient(error: unknown): boolean {
  const code = (error as Partial<AppError> | null)?.code;
  return typeof code === "number" && code >= 400 && code < 500;
}

export function createQueryClient(): QueryClient {
  // Le backend refuse une action parce que la boutique est suspendue, expirée ou archivée :
  // on relit aussitôt son statut pour que la bannière explique pourquoi (au lieu d'une erreur muette).
  const relireStatutBoutique = (error: unknown, queryKey?: readonly unknown[]) => {
    const estLaRequeteDuStatut = queryKey?.[0] === CLE_MA_BOUTIQUE[0] && queryKey?.[1] === CLE_MA_BOUTIQUE[1];
    if (estAccesBoutiqueRefuse(error) && !estLaRequeteDuStatut) {
      void client.invalidateQueries({ queryKey: CLE_MA_BOUTIQUE });
    }
  };

  const client: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: (error, query) => relireStatutBoutique(error, query.queryKey) }),
    mutationCache: new MutationCache({ onError: (error) => relireStatutBoutique(error) }),
    defaultOptions: {
      queries: {
        staleTime: 0,
        gcTime: 300_000,
        // Un refus du serveur (4xx : suspendu, introuvable, interdit) ne change pas en réessayant.
        retry: (failureCount, error) => !estErreurClient(error) && failureCount < 1,
        refetchOnWindowFocus: false,
      },
    },
  });

  return client;
}
