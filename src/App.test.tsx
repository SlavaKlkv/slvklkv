import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";
import { CASE_STUDIES, getPortfolio, PROFILE } from "./data/portfolio";

describe("Portfolio App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("renders profile identity, skip link, cases, and capabilities", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: "Перейти к основному содержимому" })
    ).toHaveAttribute("href", "#main-content");
    expect(
      screen.getByRole("heading", { level: 1, name: PROFILE.name })
    ).toBeInTheDocument();
    expect(screen.getAllByText(PROFILE.role).length).toBeGreaterThan(0);

    const resumeLinks = screen.getAllByRole("link", { name: /резюме/i });
    expect(resumeLinks[0]).toHaveAttribute("href", PROFILE.resumeUrl);

    expect(
      screen.getByRole("heading", { level: 3, name: CASE_STUDIES[0].name })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Задачи, которые закрываю/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Локальные LLM, дообучение и безопасные агенты/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Серверная инфраструктура, сети и эксплуатация/i,
      })
    ).toBeInTheDocument();
    expect(screen.queryByText(/\bsrvr\b/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bunbnd/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Москва/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Сейчас/i)).not.toBeInTheDocument();
  });

  it("filters case studies and keeps the selected project open", () => {
    render(<App />);
    const expectedIds = [
      "marketplace-autolisting",
      "ent_docs_assist",
      "keitaro-campaign-manager",
      "agency_leads_crm",
      "photo_metadata_ai",
    ];
    expect(CASE_STUDIES.map((c) => c.id)).toEqual(expectedIds);

    const secondCase = CASE_STUDIES[1];
    const cardHeading = screen.getByRole("heading", {
      level: 3,
      name: secondCase.name,
    });
    const card = cardHeading.closest("button");
    expect(card).not.toBeNull();
    fireEvent.click(card!);
    expect(card).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("heading", { level: 3, name: secondCase.name })).toHaveLength(2);
    fireEvent.mouseLeave(card!.parentElement!);
    expect(card).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Десктопное приложение" }));
    expect(screen.getByRole("heading", { level: 3, name: "Photo Metadata AI" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: secondCase.name })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Все" }));
    expect(screen.getAllByRole("button", { name: /MP Autolisting|Enterprise Docs Assistant|Keitaro Campaign Manager|Agency Leads CRM|Photo Metadata AI/ }).length).toBe(5);

    expect(
      screen.getByRole("link", { name: /Все репозитории на GitHub/i })
    ).toHaveAttribute("href", "https://github.com/SlavaKlkv?tab=repositories");
    fireEvent.click(screen.getByRole("button", { name: /Photo Metadata AI/ }));
    expect(screen.getByRole("link", { name: "Лендинг" })).toBeInTheDocument();
  });

  it("opens a project on hover and keeps it open after pinning", () => {
    render(<App />);
    const card = screen.getByRole("heading", { level: 3, name: "MP Autolisting" }).closest("button")!;
    const slot = card.parentElement!;

    fireEvent.mouseEnter(slot);
    expect(screen.getByRole("button", { name: "Закрепить" })).toBeInTheDocument();
    fireEvent.mouseLeave(slot);
    expect(screen.queryByRole("button", { name: "Закрепить" })).not.toBeInTheDocument();

    fireEvent.mouseEnter(slot);
    fireEvent.click(screen.getByRole("button", { name: "Закрепить" }));
    fireEvent.mouseLeave(slot);
    expect(screen.getByRole("button", { name: "Открепить" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { level: 2, name: "Кейсы" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Свернуть" }));
    expect(screen.queryByRole("button", { name: "Открепить" })).not.toBeInTheDocument();
  });

  it("opens and filters the Cmd+K command palette", () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });

    const dialog = screen.getByRole("dialog", { name: "Командная палитра" });
    expect(dialog).toBeInTheDocument();

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "GitHub" } });
    expect(
      screen.getByRole("option", { name: /Открыть GitHub/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("switches theme mode via topbar pill", () => {
    render(<App />);
    const lightBtn = screen.getByRole("button", { name: "Светлая тема" });
    fireEvent.click(lightBtn);

    expect(lightBtn).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe(
      "light"
    );
  });

  it("switches between Russian and English localization", () => {
    const en = getPortfolio("en");
    render(<App />);

    const enBtn = screen.getByRole("button", { name: "EN" });
    fireEvent.click(enBtn);

    expect(enBtn).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe(en.ui.meta.title);
    expect(localStorage.getItem("slvklkv-locale")).toBe("en");

    expect(
      screen.getByRole("heading", { level: 1, name: en.profile.name })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.ui.capabilities.title })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Moscow/i)).not.toBeInTheDocument();
  });

  it("reads initial locale from query parameter", () => {
    const en = getPortfolio("en");
    window.history.replaceState({}, "", "/?lang=en");

    render(<App />);

    expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(
      screen.getByRole("heading", { level: 1, name: en.profile.name })
    ).toBeInTheDocument();
  });
});
