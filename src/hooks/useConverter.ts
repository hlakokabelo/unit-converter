import { useMemo } from "react";

export function useConverter(
  value: number,
  fromFactor: number,
  toFactor: number
) {
  return useMemo(() => {
    return ((value * fromFactor) / toFactor).toFixed(6);
  }, [value, fromFactor, toFactor]);
}