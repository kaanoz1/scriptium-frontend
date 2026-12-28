import { TSerializedResponse } from "@/util/types/SerializedResponse";

export class OnceLoaded<T> {
  private pending: Promise<TSerializedResponse<T>> | null = null;

  public constructor(private readonly load: () => Promise<TSerializedResponse<T>>) {}

  public async get(): Promise<TSerializedResponse<T>> {
    this.pending ??= this.load();
    const response = await this.pending;
    if (!response.ok) this.pending = null;
    return response;
  }
}
