// Видимость строк перевода RU/AM в карточке слова — независимая настройка
// от языка интерфейса (пользователь просил чекбокс «показывать русский
// перевод по желанию», см. ITERATIONS.md, итерация 3).

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface SettingsContextValue {
  showRu: boolean;
  showAm: boolean;
  setShowRu: (value: boolean) => void;
  setShowAm: (value: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

const STORAGE_KEY = "dictionary.visibility";

function readStored(): { showRu: boolean; showAm: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // localStorage недоступен — используем значения по умолчанию
  }
  return { showRu: true, showAm: true };
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const initial = readStored();
  const [showRu, setShowRu] = useState(initial.showRu);
  const [showAm, setShowAm] = useState(initial.showAm);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ showRu, showAm }));
    } catch {
      // игнорируем — не критично
    }
  }, [showRu, showAm]);

  const value = useMemo(() => ({ showRu, showAm, setShowRu, setShowAm }), [showRu, showAm]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings должен вызываться внутри SettingsProvider");
  return ctx;
}
