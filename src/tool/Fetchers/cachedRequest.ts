import "server-only";
import { unstable_cache } from "next/cache";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

const REVALIDATE_SECONDS = 300;

class FailedResponse<T> extends Error {
  public constructor(public readonly response: TSerializedResponse<T>) {
    super(`Request failed with status ${response.status}`);
  }
}

export function cachedRequest<TArgs extends Array<string | number>, T>(
  key: string,
  request: (...args: TArgs) => Promise<TSerializedResponse<T>>,
): (...args: TArgs) => Promise<TSerializedResponse<T>> {
  const cached = unstable_cache(
    async (...args: TArgs) => {
      const response = await request(...args);
      if (!response.ok) throw new FailedResponse(response);
      return response;
    },
    [key],
    { revalidate: REVALIDATE_SECONDS },
  );

  return async (...args) => {
    try {
      return await cached(...args);
    } catch (error) {
      if (error instanceof FailedResponse) return error.response;
      throw error;
    }
  };
}
