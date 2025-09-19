export type ParsedError = {
  code: number;
  message: string;
  url?: string;
  fallbackUsed?: boolean;
};

function isPartialParsedError(obj: any): obj is Partial<ParsedError> {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.message === "string" &&
    (typeof obj.code === "number" || obj.code === undefined)
  );
}

export function parseApiError(
  error: unknown,
  options?: { fallbackUsed?: boolean; log?: boolean }
): ParsedError {
  let parsedError: ParsedError = {
    code: 500,
    message: "Unknown error",
  };

  const tryParse = (str: string) => {
    try {
      return JSON.parse(str);
    } catch {
      return undefined;
    }
  };

  let extracted: Partial<ParsedError> | undefined = undefined;

  if (typeof error === "string") {
    extracted = tryParse(error);
    if (!extracted) {
      parsedError.message = error;
    }
  } else if (error instanceof Error) {
    extracted = tryParse(error.message);
    if (!extracted) {
      parsedError.message = error.message;
    }
  } else if (isPartialParsedError(error)) {
    extracted = error;
  }

  if (extracted) {
    parsedError = {
      ...parsedError,
      ...extracted, // safely merged
    };
  }

  if (options?.fallbackUsed) {
    parsedError.fallbackUsed = true;
  }

  if (options?.log) {
    console.error("[Parsed API Error]", parsedError);
  }

  return parsedError;
}
