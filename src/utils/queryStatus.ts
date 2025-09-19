import { UseQueryResult } from "@tanstack/react-query";

export function getQueryStatus(
  queries: Record<string, UseQueryResult>,
  blockingKeys: string[] = []
) {
  const isLoading = Object.values(queries).some((q) => q.isLoading);

  const blockingErrors = Object.entries(queries).filter(
    ([key, q]) => blockingKeys.includes(key) && q.isError
  );

  const isError = blockingErrors.length > 0;
  const error = blockingErrors[0]?.[1].error;

  return { isLoading, isError, error };
}
