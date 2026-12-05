"use client";

import { useEffect } from "react";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { useOnline } from "@/util/components/Error/useOnline";

type Props = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function Error({ error, unstable_retry }: Props) {
  const online = useOnline();

  useEffect(() => {
    console.error(error);
  }, [error]);

  if (!online) return <ErrorScreen kind="offline" onRetry={unstable_retry} />;

  return (
    <ErrorScreen
      kind="crash"
      onRetry={unstable_retry}
      details={{ message: error.message, digest: error.digest }}
    />
  );
}
