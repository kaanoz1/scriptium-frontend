import { notFound } from "next/navigation";
import { errorKindForStatus } from "@/util/components/Error/errorKindForStatus";
import { ResponseError } from "@/util/components/Error/ResponseError";
import { ResponseCodes } from "@/util/types/ResponseCodes";

export function errorView(status: number): never {
  const kind = errorKindForStatus(status);
  if (kind === "notFound") notFound();
  throw new ResponseError(status, kind);
}

export function statusView(status: number): null {
  return status === ResponseCodes.OK ? null : errorView(status);
}
