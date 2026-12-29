export type Locale = "ru" | "en";

const STORAGE_KEY = "slvklkv-locale";

function isLocale(value: string | null): value is Locale {
  return value === "ru" || value === "en";
}

export function readInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (isLocale(param)) {
        return param;
      }
    } catch {
      // ignore URL parsing errors
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  return "ru";
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // ignore storage errors
  }
}

export function applyDocumentLocale(
  locale: Locale,
  meta: { title: string; description: string },
): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.title = meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute("content", meta.description);
  }
}
