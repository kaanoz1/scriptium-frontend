import axios from "axios";
import { logger } from "@/lib/Logger";
import { ResponseCodes } from "@/util/types/ResponseCodes";

const TIMEOUT_CODES = new Set(["ECONNABORTED", "ETIMEDOUT"]);

export function failureStatus(error: unknown, caller: string): number {
  if (!axios.isAxiosError(error)) {
    logger.error(`Unexpected error in ${caller}: ${error}`);
    return ResponseCodes.UNKNOWN_ERROR;
  }
  if (error.code && TIMEOUT_CODES.has(error.code)) {
    logger.error(`Request timed out in ${caller}: ${error.config?.url}`);
    return ResponseCodes.REQUEST_TIMEOUT;
  }
  logger.error(`Server unreachable in ${caller}: ${error.config?.url}`);
  return ResponseCodes.NETWORK_ERROR;
}
