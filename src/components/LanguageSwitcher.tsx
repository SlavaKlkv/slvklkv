import type { Locale } from "../i18n/locale";

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
  ariaLabel: string;
}

const OPTIONS: { id: Locale; label: string }[] = [
  { id: "ru", label: "RU" },
  { id: "en", label: "EN" },
];

export function LanguageSwitcher({
  locale,
  onChange,
  ariaLabel,
}: LanguageSwitcherProps) {
  return (
    <div className="lang-pill" role="group" aria-label={ariaLabel}>
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className="lang-btn"
          aria-pressed={locale === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
