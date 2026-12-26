import { ErrorKind, ERROR_SCREENS } from "@/util/components/Error/errorScreens";

const DIGEST_PREFIX = "response:";

export class ResponseError extends Error {
  public readonly digest: string;

  public constructor(status: number, kind: ErrorKind) {
    super(`Backend responded with status ${status}`);
    this.name = "ResponseError";
    this.digest = `${DIGEST_PREFIX}${kind}`;
  }
}

export const errorKindFromDigest = (digest: string | undefined): ErrorKind | null => {
  if (!digest?.startsWith(DIGEST_PREFIX)) return null;
  const kind = digest.slice(DIGEST_PREFIX.length);
  return kind in ERROR_SCREENS ? (kind as ErrorKind) : null;
};
