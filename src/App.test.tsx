import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { CASE_STUDIES, getPortfolio, PROFILE } from "./data/portfolio";

describe("Portfolio App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("renders profile identity, skip link, cases, capabilities, and now section", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: "Перейти к основному содержимому" })
    ).toHaveAttribute("href", "#main-content");
    expect(
      screen.getByRole("heading", { level: 1, name: PROFILE.name })
    ).toBeInTheDocument();
    expect(container.querySelector(".hero-role")).toHaveTextContent(
      PROFILE.role
    );
    expect(
      screen.queryByText(/Открыт к предложениям/i)
    ).not.toBeInTheDocument();
    expect(container.querySelector(".hero-badge")).not.toBeInTheDocument();
    expect(container.querySelector(".hero-role-dash")).not.toBeInTheDocument();

    const resumeLinks = screen.getAllByRole("link", { name: "Резюме" });
    expect(resumeLinks).toHaveLength(2);
    expect(resumeLinks[0]).toHaveAttribute("href", PROFILE.resumeUrl);

    expect(
      screen.getByRole("heading", { level: 3, name: CASE_STUDIES[0].name })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Задачи, которые закрываю/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Сейчас и как я работаю/i })
    ).toBeInTheDocument();
  });

  it("switches active case study via stepper tabs", () => {
    render(<App />);
    const secondCase = CASE_STUDIES[1];

    fireEvent.click(screen.getByRole("tab", { name: new RegExp(secondCase.name, "i") }));
    expect(
      screen.getByRole("heading", { level: 3, name: secondCase.name })
    ).toBeInTheDocument();
    expect(screen.getByText(secondCase.problem)).toBeInTheDocument();
  });

  it("opens and filters the Cmd+K command palette", () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });

    const dialog = screen.getByRole("dialog", { name: "Командная палитра" });
    expect(dialog).toBeInTheDocument();

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "GitHub" } });
    expect(screen.getByRole("option", { name: /Открыть GitHub/i })).toBeInTheDocument();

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
    const { container } = render(<App />);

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
    expect(
      screen.getByRole("heading", { level: 2, name: en.now.title })
    ).toBeInTheDocument();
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

  it("renders email contact link and copies email to clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const emailLink = screen.getByRole("link", { name: PROFILE.email });
    expect(emailLink).toHaveAttribute("href", `mailto:${PROFILE.email}`);

    const copyBtn = screen.getByRole("button", {
      name: `Копировать ${PROFILE.email}`,
    });

    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(screen.getByRole("link", { name: PROFILE.email })).toHaveAttribute(
      "href",
      `mailto:${PROFILE.email}`
    );
    expect(
      screen.getByRole("button", { name: `Copy ${PROFILE.email}` })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "RU" }));
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(PROFILE.email);
      expect(copyBtn).toHaveAttribute("aria-label", "Скопировано ✓");
    });
  });

  it("groups Telegram links in the first contact row, other links in the second, and omits stack restriction", () => {
    const { container } = render(<App />);

    const contactSection = container.querySelector("#contact");
    expect(contactSection).not.toBeNull();

    const ruDesc = contactSection!.querySelector(".contact-desc")?.textContent ?? "";
    expect(ruDesc).not.toMatch(/React|TypeScript|Python|FastAPI/i);

    const rows = contactSection!.querySelectorAll(".contact-links-row");
    expect(rows).toHaveLength(2);

    const [telegramRow, otherRow] = rows;
    expect(
      telegramRow.querySelector(`a[href="${PROFILE.telegramUrl}"]`)
    ).not.toBeNull();
    expect(telegramRow.textContent).toContain(PROFILE.telegramHandle);
    expect(telegramRow.querySelector(`a[href^="mailto:"]`)).toBeNull();
    expect(
      telegramRow.querySelector(`a[href="${PROFILE.githubUrl}"]`)
    ).toBeNull();
    expect(
      telegramRow.querySelector(`a[href="${PROFILE.resumeUrl}"]`)
    ).toBeNull();

    expect(
      otherRow.querySelector(`a[href="mailto:${PROFILE.email}"]`)
    ).not.toBeNull();
    expect(
      otherRow.querySelector(`button[aria-label="Копировать ${PROFILE.email}"]`)
    ).not.toBeNull();
    expect(
      otherRow.querySelector(`a[href="${PROFILE.githubUrl}"]`)
    ).not.toBeNull();
    expect(
      otherRow.querySelector(`a[href="${PROFILE.resumeUrl}"]`)
    ).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    const enDesc = contactSection!.querySelector(".contact-desc")?.textContent ?? "";
    expect(enDesc).not.toMatch(/React|TypeScript|Python|FastAPI/i);
  });

  it("blurs buttons and links after pointer clicks", () => {
    render(<App />);

    const allFilterAndMore = screen.getAllByRole("button", {
      name: /Все проекты/i,
    });
    const controls: HTMLElement[] = [
      screen.getByRole("button", { name: "EN" }),
      screen.getByRole("button", { name: "RU" }),
      screen.getByRole("button", { name: "Светлая тема" }),
      ...allFilterAndMore,
      screen.getAllByRole("button", { name: /Показать ещё/i })[0],
      screen.getByRole("button", { name: /Копировать @/i }),
      screen.getByRole("button", { name: `Копировать ${PROFILE.email}` }),
      screen.getByRole("link", { name: PROFILE.email }),
    ];

    for (const control of controls) {
      control.focus();
      expect(control).toHaveFocus();
      fireEvent.click(control, { detail: 1 });
      expect(control).not.toHaveFocus();
    }

    const navLink = screen
      .getAllByRole("link", { name: /Проекты/i })
      .find((link) => link.closest("nav.nav"));
    expect(navLink).toBeDefined();
    navLink!.focus();
    expect(navLink!).toHaveFocus();
    fireEvent.click(navLink!, { detail: 1 });
    expect(navLink!).not.toHaveFocus();

    const heroCta = screen.getAllByRole("link", { name: /Написать в Telegram/i })[0];
    heroCta.focus();
    expect(heroCta).toHaveFocus();
    fireEvent.click(heroCta, { detail: 1 });
    expect(heroCta).not.toHaveFocus();
  });

  it("keeps focus on keyboard activation", () => {
    render(<App />);

    const enBtn = screen.getByRole("button", { name: "EN" });
    enBtn.focus();
    expect(enBtn).toHaveFocus();

    fireEvent.click(enBtn, { detail: 0 });
    expect(enBtn).toHaveAttribute("aria-pressed", "true");
    expect(enBtn).toHaveFocus();
  });

  it("blurs focused control on outside pointer down, drag release outside, and Escape", () => {
    render(<App />);

    const ruBtn = screen.getByRole("button", { name: "RU" });
    const heading = screen.getByRole("heading", { level: 1, name: PROFILE.name });

    // Клик вне сфокусированного элемента
    ruBtn.focus();
    expect(ruBtn).toHaveFocus();
    fireEvent.mouseDown(heading, { button: 0 });
    expect(ruBtn).not.toHaveFocus();

    // Нажатие на кнопку и отпускание за её пределами
    ruBtn.focus();
    expect(ruBtn).toHaveFocus();
    fireEvent.mouseDown(ruBtn, { button: 0 });
    fireEvent.mouseUp(document.body, { button: 0 });
    expect(ruBtn).not.toHaveFocus();

    // Нажатие Escape
    const navLink = screen
      .getAllByRole("link", { name: /Опыт/i })
      .find((link) => link.closest("nav.nav"));
    expect(navLink).toBeDefined();
    navLink!.focus();
    expect(navLink!).toHaveFocus();
    fireEvent.keyDown(navLink!, { key: "Escape" });
    expect(navLink!).not.toHaveFocus();
  });
});
