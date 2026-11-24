import { useEffect, useState } from "react";

/**
 * useDebounce hook - delays updating debounced value until delay ms have elapsed.
 * Satisfies Mandate #3: Debounce search and autocomplete inputs.
 */
export function useDebounce<T>(value: T, delay = 350): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
