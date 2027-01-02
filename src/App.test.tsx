import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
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
      screen.getByRole("heading", { level: 2, name: getPortfolio("ru").ui.capabilities.title })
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
    const trigger = slot.querySelector(".case-card") as HTMLButtonElement;
    fireEvent.mouseEnter(slot);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(heading);
    fireEvent.mouseLeave(slot);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("heading", { level: 3, name: "Enterprise Docs Assistant" })).toHaveLength(2);
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).not.toHaveFocus();

    fireEvent.click(screen.getByRole("button", { name: "Десктоп" }));
    expect(screen.getByRole("heading", { level: 3, name: "Photo Metadata AI" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "Enterprise Docs Assistant" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Все" }));
    expect(screen.getByRole("heading", { level: 2, name: "Кейсы, которые можно посмотреть" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Подробнее:/ })).toHaveLength(5);
    expect(screen.getByRole("link", { name: /Все репозитории на GitHub/i })).toHaveAttribute("href", "https://github.com/SlavaKlkv?tab=repositories");
    fireEvent.click(screen.getAllByRole("button", { name: /^Подробнее:/ })[4].querySelector(".case-category")!);
    expect(screen.getByRole("link", { name: "Лендинг" })).toBeInTheDocument();
  });

  it("opens hovered project with Enter and closes it with Escape", () => {
    render(<App />);
    const slot = screen.getByRole("heading", { level: 3, name: "MP Autolisting" }).closest(".case-card-slot")!;
    const trigger = slot.querySelector(".case-card") as HTMLButtonElement;
    fireEvent.mouseEnter(slot);
    fireEvent.keyDown(document.body, { key: "Enter" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).not.toHaveFocus();
    expect(screen.getByRole("heading", { level: 2, name: "Кейсы, которые можно посмотреть" })).toBeInTheDocument();
  });

  it("opens full screenshots and dismisses image before project details", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" }));
    const screenshot = screen.getAllByRole("button", { name: /Открыть изображение: Enterprise Docs Assistant/ })[0];
    fireEvent.click(screenshot);
    const dialog = screen.getByRole("dialog", { name: /Enterprise Docs Assistant/ });
    expect(dialog.querySelector("img")).toHaveAttribute("src", "/cases/ent-docs-assist-dark.png");
    expect(screen.queryByRole("button", { name: "Следующее изображение" })).not.toBeInTheDocument();
    const close = screen.getByRole("button", { name: "Закрыть изображение" });
    fireEvent.keyDown(close, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: /Enterprise Docs Assistant/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" })).toHaveAttribute("aria-expanded", "true");
    expect(close).not.toHaveFocus();
    expect(screenshot).not.toHaveFocus();
  });

  it("renders screencast videos for cases with demos and opens them in lightbox", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Подробнее: MP Autolisting" }));
    const mpVideoBtn = screen.getByRole("button", { name: /Открыть видео: MP Autolisting/ });
    expect(mpVideoBtn.querySelector("video")).toHaveAttribute("src", "/cases/mp-autolisting-demo.mp4");

    fireEvent.click(mpVideoBtn);
    const dialogVideo = screen.getByRole("dialog").querySelector("video");
    expect(dialogVideo).toHaveAttribute("src", "/cases/mp-autolisting-demo.mp4");
    expect(dialogVideo).toHaveAttribute("poster", "/cases/mp-autolisting-card.png");

    // Закрытие по кнопке и расфокус триггера
    fireEvent.click(screen.getByRole("button", { name: "Закрыть изображение" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mpVideoBtn).not.toHaveFocus();

    // Проверка Keitaro Campaign Manager
    fireEvent.click(screen.getByRole("button", { name: "Подробнее: Keitaro Campaign Manager" }));
    const keitaroVideoBtn = screen.getByRole("button", { name: /Открыть видео: Keitaro Campaign Manager/ });
    expect(keitaroVideoBtn.querySelector("video")).toHaveAttribute("src", "/cases/keitaro-campaign-manager-demo.mp4");

    fireEvent.click(keitaroVideoBtn);
    fireEvent.mouseDown(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(keitaroVideoBtn).not.toHaveFocus();
  });

  it("scrolls back to the start of the cases section when closing a card", async () => {
    const scrollIntoView = vi.fn();
    render(<App />);
    const casesSection = document.getElementById("cases")!;
    casesSection.scrollIntoView = scrollIntoView;

    fireEvent.click(screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" }));
    expect(scrollIntoView).not.toHaveBeenCalled();

    const trigger = screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" });
    fireEvent.click(screen.getByRole("button", { name: "Свернуть" }));
    expect(trigger).not.toHaveFocus();
    await waitFor(() => {
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    });

    scrollIntoView.mockClear();
    const mpTrigger = screen.getByRole("button", { name: "Подробнее: MP Autolisting" });
    fireEvent.click(mpTrigger);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(mpTrigger).not.toHaveFocus();
    await waitFor(() => {
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    });
  });

  it("keeps the cases section header visible even when scrolled past or remounted", async () => {
    const observe = vi.fn();
    const unobserve = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      vi.fn(() => ({
        observe,
        unobserve,
        disconnect,
        root: null,
        rootMargin: "0px",
        thresholds: [0.05],
        takeRecords: () => [],
      }))
    );

    try {
      const { container } = render(<App />);
      const header = container.querySelector(".cases-header") as HTMLElement;
      expect(header).toBeInTheDocument();
      expect(header).toHaveClass("is-visible");

      // Имитируем перерисовку/HMR заголовка, когда он уже выше области просмотра
      const parent = header.parentElement!;
      header.remove();
      const remounted = document.createElement("div");
      remounted.className = "section-header cases-header";
      remounted.setAttribute("data-reveal", "up");
      remounted.getBoundingClientRect = () =>
        ({ top: -120, bottom: -40, left: 0, right: 0, width: 0, height: 80, x: 0, y: -120, toJSON: () => ({}) });
      parent.prepend(remounted);

      await waitFor(() => {
        expect(remounted).toHaveClass("is-visible");
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("removes focus with Escape across navigation, filters and theme controls", () => {
    render(<App />);
    const controls = [
      screen.getByRole("button", { name: "EN" }),
      screen.getByRole("button", { name: "Светлая тема" }),
      screen.getByRole("button", { name: "ИИ" }),
      screen.getByRole("link", { name: /Все репозитории на GitHub/ }),
    ];
    for (const control of controls) {
      control.focus();
      expect(control).toHaveFocus();
      fireEvent.keyDown(control, { key: "Escape" });
      expect(control).not.toHaveFocus();
    }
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
    expect(input).not.toHaveFocus();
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

  it("scrolls each marquee row independently with its own ← / → buttons", () => {
    const { container } = render(<App />);
    const rows = Array.from(container.querySelectorAll<HTMLDivElement>(".marquee-row"));
    expect(rows).toHaveLength(3);

    const scrollBySpies = rows.map((row) => {
      const spy = vi.fn();
      row.scrollBy = spy;
      return spy;
    });

    const nextBtns = screen.getAllByRole("button", { name: "Прокрутить технологии вправо" });
    const prevBtns = screen.getAllByRole("button", { name: "Прокрутить технологии влево" });
    expect(nextBtns).toHaveLength(3);
    expect(prevBtns).toHaveLength(3);

    fireEvent.click(nextBtns[1]);
    expect(scrollBySpies[0]).not.toHaveBeenCalled();
    expect(scrollBySpies[1]).toHaveBeenCalledWith({ left: 280, behavior: "smooth" });
    expect(scrollBySpies[2]).not.toHaveBeenCalled();

    fireEvent.click(prevBtns[2]);
    expect(scrollBySpies[2]).toHaveBeenCalledWith({ left: -280, behavior: "smooth" });

    // Клавиатурные стрелки ← / → прокручивают строку под курсором
    const wraps = Array.from(container.querySelectorAll<HTMLDivElement>(".marquee-row-wrap"));
    fireEvent.pointerEnter(wraps[0]);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(scrollBySpies[0]).toHaveBeenCalledWith({ left: 280, behavior: "smooth" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(scrollBySpies[0]).toHaveBeenCalledWith({ left: -280, behavior: "smooth" });
    fireEvent.pointerLeave(wraps[0]);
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
