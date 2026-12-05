import React from "react";
import { notFound } from "next/navigation";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { errorKindForStatus } from "@/util/components/Error/errorKindForStatus";
import { ResponseCodes } from "@/util/types/ResponseCodes";

export function errorView(status: number): React.ReactElement {
  const kind = errorKindForStatus(status);
  if (kind === "notFound") notFound();
  return <ErrorScreen kind={kind} />;
}

export function statusView(status: number): React.ReactElement | null {
  return status === ResponseCodes.OK ? null : errorView(status);
}
