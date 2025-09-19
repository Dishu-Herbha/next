import { ReactNode } from "react";
import { UseQueryResult } from "@tanstack/react-query";

interface WithQueryProps<T> {
  query: UseQueryResult<T>;
  loadingFallback?: ReactNode;
  errorFallback?: (error: unknown) => ReactNode;
  children: (data: T) => ReactNode;
}

export function WithQuery<T>({
  query,
  loadingFallback = <p>Loading...</p>,
  errorFallback = (err) => <p>Error: {(err as Error)?.message}</p>,
  children,
}: WithQueryProps<T>) {
  if (query.isLoading) return <>{loadingFallback}</>;
  if (query.isError) return <>{errorFallback(query.error)}</>;
  if (!query.data) return <>{errorFallback(new Error("No data found"))}</>;
  return <>{children(query.data)}</>;
}
