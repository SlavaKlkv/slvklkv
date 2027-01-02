import { useEffect, useMemo, useRef, useState } from "react";
import type {
  CaseStudyItem,
  CommandPaletteStrings,
  ProfileData,
  UiStrings,
} from "../data/portfolio";
import type { Locale } from "../i18n/locale";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
  cases: CaseStudyItem[];
  navUi: UiStrings["nav"];
  ui: CommandPaletteStrings;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
}

function applyThemeMode(mode: "dark" | "light" | "system") {
  try {
    localStorage.setItem("slvklkv-theme", mode);
  } catch {
    // ignore storage errors
  }
  const prefersDark =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : true;
  const resolved = mode === "system" ? (prefersDark ? "dark" : "light") : mode;
  document.documentElement.setAttribute("data-theme", resolved);
  document.documentElement.setAttribute("data-theme-mode", mode);
}

/**
 * Командная палитра (Cmd+K / Ctrl+K) для быстрой навигации, открытия демо,
 * копирования контакта и переключения темы/языка.
 */
export function CommandPalette({
  open,
  onClose,
  profile,
  cases,
  navUi,
  ui,
  locale,
  onChangeLocale,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setCopied(false);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const copyTelegram = async () => {
      try {
        await navigator.clipboard.writeText(profile.telegramHandle);
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
          onClose();
        }, 700);
      } catch {
        onClose();
      }
    };

    return [
      {
        id: "nav-cases",
        group: ui.groups.navigation,
        label: navUi.cases,
        hint: "#cases",
        action: () => jumpTo("#cases"),
      },
      {
        id: "nav-capabilities",
        group: ui.groups.navigation,
        label: navUi.capabilities,
        hint: "#capabilities",
        action: () => jumpTo("#capabilities"),
      },
      {
        id: "nav-contact",
        group: ui.groups.navigation,
        label: navUi.contact,
        hint: "#contact",
        action: () => jumpTo("#contact"),
      },
      ...cases.flatMap((item) => {
        const url = item.liveUrl ?? item.repoUrl;
        if (!url) return [];
        return [{
          id: `demo-${item.id}`,
          group: ui.groups.demos,
          label: `${item.name} — ${item.tagline}`,
          hint: "↗",
          action: () => openExternal(url),
        }];
      }),
      {
        id: "link-telegram",
        group: ui.groups.links,
        label: ui.actions.openTelegram,
        hint: "↗",
        action: () => openExternal(profile.telegramUrl),
      },
      {
        id: "link-copy-tg",
        group: ui.groups.links,
        label: copied ? ui.actions.copiedTelegram : ui.actions.copyTelegram,
        hint: "Copy",
        action: copyTelegram,
      },
      {
        id: "link-resume",
        group: ui.groups.links,
        label: ui.actions.openResume,
        hint: "PDF ↗",
        action: () => openExternal(profile.resumeUrl),
      },
      {
        id: "link-github",
        group: ui.groups.links,
        label: ui.actions.openGithub,
        hint: "↗",
        action: () => openExternal(profile.githubUrl),
      },
      {
        id: "pref-lang",
        group: ui.groups.preferences,
        label: ui.actions.switchLang,
        hint: locale === "ru" ? "EN" : "RU",
        action: () => {
          onChangeLocale(locale === "ru" ? "en" : "ru");
          onClose();
        },
      },
      {
        id: "pref-dark",
        group: ui.groups.preferences,
        label: ui.actions.switchThemeDark,
        action: () => {
          applyThemeMode("dark");
          onClose();
        },
      },
      {
        id: "pref-light",
        group: ui.groups.preferences,
        label: ui.actions.switchThemeLight,
        action: () => {
          applyThemeMode("light");
          onClose();
        },
      },
      {
        id: "pref-system",
        group: ui.groups.preferences,
        label: ui.actions.switchThemeSystem,
        action: () => {
          applyThemeMode("system");
          onClose();
        },
      },
    ];
  }, [cases, copied, locale, navUi, onChangeLocale, onClose, profile, ui]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  }

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="palette-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={ui.dialogAria}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="palette-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.placeholder}
            aria-label={ui.placeholder}
          />
          <span className="palette-esc">{ui.closeHint}</span>
        </div>

        <div className="palette-list" role="listbox">
          {filtered.length === 0 ? (
            <p className="palette-empty">{ui.empty}</p>
          ) : (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={idx === selectedIndex}
                className={`palette-item ${idx === selectedIndex ? "is-selected" : ""}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={cmd.action}
              >
                <span className="palette-item-main">
                  <span className="palette-item-group">{cmd.group}</span>
                  <span className="palette-item-label">{cmd.label}</span>
                </span>
                {cmd.hint ? (
                  <span className="palette-item-hint">{cmd.hint}</span>
                ) : null}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
