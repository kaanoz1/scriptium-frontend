import { useCallback, useRef, useState } from "react";
import { TIsnadGraph } from "@/dto/Islam/Hadith/ArabicOnly";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

export type LoadIsnadGraph = () => Promise<TSerializedResponse<TIsnadGraph>>;

export const useIsnadGraph = (initial: TIsnadGraph | null, load?: LoadIsnadGraph) => {
  const [graph, setGraph] = useState(initial);
  const [hasFailed, setHasFailed] = useState(false);
  const isRequested = useRef(false);

  const request = useCallback(() => {
    if (initial || !load || isRequested.current) return;
    isRequested.current = true;
    void load().then((response) => {
      if (response.ok && response.data) {
        setGraph(response.data);
        return;
      }
      isRequested.current = false;
      setHasFailed(true);
    });
  }, [initial, load]);

  const retry = () => {
    setHasFailed(false);
    request();
  };

  return { graph, hasFailed, request, retry };
};
