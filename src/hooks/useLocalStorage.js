import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    // Defensivo: evita romper render si localStorage no esta disponible o contiene JSON invalido.
    if (typeof window === 'undefined') return initialValue;

    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // No-op: en modos privados o storage bloqueado no interrumpimos la app.
    }
  }, [key, value]);

  return [value, setValue];
}
