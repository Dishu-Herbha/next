export interface ApiResponse<T> {
  status: number;
  message: string;
  error: string;
  stackTrace: string;
  data: T;
}

export function mapApiResponse<T>(
  response: any,
  dataMapper?: (data: any) => T
): ApiResponse<T> {
  return {
    status: response.status ?? 500,
    message: response.message ?? "",
    error: response.error ?? "",
    stackTrace: response.stackTrace ?? "",
    data: dataMapper ? dataMapper(response.data) : response.data,
  };
}
