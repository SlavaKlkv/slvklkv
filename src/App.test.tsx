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

  it("filters cases and opens details only on request", () => {
    render(<App />);
    expect(CASE_STUDIES).toHaveLength(5);
    const heading = screen.getByRole("heading", { level: 3, name: "Enterprise Docs Assistant" });
    const slot = heading.closest(".case-card-slot")!;
    const trigger = slot.querySelector(".case-open") as HTMLButtonElement;
    fireEvent.mouseEnter(slot);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    fireEvent.mouseLeave(slot);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("heading", { level: 3, name: "Enterprise Docs Assistant" })).toHaveLength(2);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();

    fireEvent.click(screen.getByRole("button", { name: "Десктоп" }));
    expect(screen.getByRole("heading", { level: 3, name: "Photo Metadata AI" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "Enterprise Docs Assistant" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Все" }));
    expect(screen.getAllByRole("button", { name: "Подробнее" })).toHaveLength(5);
    expect(screen.getByRole("link", { name: /Все репозитории на GitHub/i })).toHaveAttribute("href", "https://github.com/SlavaKlkv?tab=repositories");
    fireEvent.click(screen.getAllByRole("button", { name: "Подробнее" })[4]);
    expect(screen.getByRole("link", { name: "Лендинг" })).toBeInTheDocument();
  });

  it("opens hovered project with Enter and closes it with Escape", () => {
    render(<App />);
    const slot = screen.getByRole("heading", { level: 3, name: "MP Autolisting" }).closest(".case-card-slot")!;
    const trigger = slot.querySelector(".case-open") as HTMLButtonElement;
    fireEvent.mouseEnter(slot);
    fireEvent.keyDown(document.body, { key: "Enter" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("heading", { level: 2, name: "Кейсы" })).toBeInTheDocument();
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
