import { ErrorKind } from "@/util/components/Error/errorScreens";
import { ResponseCodes } from "@/util/types/ResponseCodes";

const KIND_BY_STATUS: Partial<Record<number, ErrorKind>> = {
  [ResponseCodes.BAD_REQUEST]: "badRequest",
  [ResponseCodes.UNPROCESSABLE_ENTITY]: "badRequest",
  [ResponseCodes.UNAUTHORIZED]: "forbidden",
  [ResponseCodes.FORBIDDEN]: "forbidden",
  [ResponseCodes.NOT_FOUND]: "notFound",
  [ResponseCodes.GONE]: "contentDisabled",
  [ResponseCodes.TOO_MANY_REQUESTS]: "rateLimit",
  [ResponseCodes.UNAVAILABLE_FOR_LEGAL_REASONS]: "contentLicensing",
  [ResponseCodes.SERVICE_UNAVAILABLE]: "maintenance",
  [ResponseCodes.GATEWAY_TIMEOUT]: "timeout",
  [ResponseCodes.REQUEST_TIMEOUT]: "timeout",
  [ResponseCodes.NETWORK_ERROR]: "serverError",
};

export function errorKindForStatus(status: number): ErrorKind {
  return KIND_BY_STATUS[status] ?? (status >= 500 ? "serverError" : "unknown");
}
