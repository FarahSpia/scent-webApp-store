"use client";

import { useEffect, useRef } from "react";
import type { Response } from "@/src/common/types/api.type";
import { notifyApiResponse, type ApiToastOptions } from "@/src/common/lib/util/apiToast";

interface ApiToastProps<T> extends ApiToastOptions {
  state: Response<T>;
}

export default function ApiToast<T>({
  state,
  successMessage,
  errorMessage,
  showOnSuccess,
  showOnError,
  statusMessages,
  codeMessages,
}: ApiToastProps<T>) {
  const lastStateRef = useRef<Response<T> | null>(null);

  useEffect(() => {
    if (lastStateRef.current === state) return;
    lastStateRef.current = state;

    notifyApiResponse(state, {
      successMessage,
      errorMessage,
      showOnSuccess,
      showOnError,
      statusMessages,
      codeMessages,
    });
  }, [state, successMessage, errorMessage, showOnSuccess, showOnError, statusMessages, codeMessages]);

  return null;
}
