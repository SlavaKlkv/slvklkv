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
    expect(screen.queryByRole("button", { name: "Закрыть изображение" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Enterprise Docs Assistant" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" })).toHaveAttribute("aria-expanded", "true");
    expect(close).not.toHaveFocus();
    expect(screenshot).not.toHaveFocus();
  });

  it("opens case modal without scrolling the page, navigates with arrows and keyboard, and blurs on pointer click", () => {
    const scrollBySpy = vi.spyOn(window, "scrollBy").mockImplementation(() => {});
    const scrollIntoViewSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewSpy;

    render(<App />);
    const firstTrigger = screen.getByRole("button", { name: `Подробнее: ${CASE_STUDIES[0].name}` });
    fireEvent.click(firstTrigger);

    expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");
    expect(screen.getByText(`1 / ${CASE_STUDIES.length}`)).toBeInTheDocument();
    expect(scrollBySpy).not.toHaveBeenCalled();
    expect(scrollIntoViewSpy).not.toHaveBeenCalled();

    // Переключение стрелкой на экране вперёд и расфокус кнопки после клика указателем
    const nextBtn = screen.getByRole("button", { name: "Следующий проект" });
    nextBtn.focus();
    fireEvent.click(nextBtn, { detail: 1 });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[1].name })).toBeInTheDocument();
    expect(screen.getByText(`2 / ${CASE_STUDIES.length}`)).toBeInTheDocument();
    expect(nextBtn).not.toHaveFocus();

    // Переключение с клавиатуры (ArrowRight и ArrowLeft)
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[2].name })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[1].name })).toBeInTheDocument();

    // Переключение стрелкой на экране назад и циклический переход
    fireEvent.click(screen.getByRole("button", { name: "Предыдущий проект" }), { detail: 1 });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[CASE_STUDIES.length - 1].name })).toBeInTheDocument();

    // Закрытие без скролла и восстановление overflow
    fireEvent.click(screen.getByRole("button", { name: "Свернуть" }), { detail: 1 });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
    expect(scrollBySpy).not.toHaveBeenCalled();
    expect(scrollIntoViewSpy).not.toHaveBeenCalled();

    scrollBySpy.mockRestore();
  });

  it("renders screencast videos for cases with demos and opens them in lightbox", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Подробнее: MP Autolisting" }));
    const mpVideoBtn = screen.getByRole("button", { name: /Открыть видео: MP Autolisting/ });
    expect(mpVideoBtn.querySelector("video")).toHaveAttribute("src", "/cases/mp-autolisting-demo.mp4");

    fireEvent.click(mpVideoBtn);
    const dialogVideo = screen.getByRole("dialog").querySelector("video");
    expect(dialogVideo).toHaveAttribute("src", "/cases/mp-autolisting-demo.mp4");

    // Закрытие по кнопке и расфокус триггера
    fireEvent.click(screen.getByRole("button", { name: "Закрыть изображение" }));
    expect(screen.queryByRole("button", { name: "Закрыть изображение" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "MP Autolisting" })).toBeInTheDocument();
    expect(mpVideoBtn).not.toHaveFocus();

    // Проверка Keitaro Campaign Manager
    fireEvent.click(screen.getByRole("button", { name: "Подробнее: Keitaro Campaign Manager" }));
    const keitaroVideoBtn = screen.getByRole("button", { name: /Открыть видео: Keitaro Campaign Manager/ });
    expect(keitaroVideoBtn.querySelector("video")).toHaveAttribute("src", "/cases/keitaro-campaign-manager-demo.mp4");

    fireEvent.click(keitaroVideoBtn);
    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("button", { name: "Закрыть изображение" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Keitaro Campaign Manager" })).toBeInTheDocument();
    expect(keitaroVideoBtn).not.toHaveFocus();
  });

  it("keeps scroll position when opening and closing a case modal", () => {
    const scrollIntoView = vi.fn();
    const scrollBySpy = vi.spyOn(window, "scrollBy").mockImplementation(() => {});
    render(<App />);
    const casesSection = document.getElementById("cases")!;
    casesSection.scrollIntoView = scrollIntoView;

    fireEvent.click(screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" }));
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollBySpy).not.toHaveBeenCalled();

    const trigger = screen.getByRole("button", { name: "Подробнее: Enterprise Docs Assistant" });
    fireEvent.click(screen.getByRole("button", { name: "Свернуть" }));
    expect(trigger).not.toHaveFocus();
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollBySpy).not.toHaveBeenCalled();

    const mpTrigger = screen.getByRole("button", { name: "Подробнее: MP Autolisting" });
    fireEvent.click(mpTrigger);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(mpTrigger).not.toHaveFocus();
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollBySpy).not.toHaveBeenCalled();

    scrollBySpy.mockRestore();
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

  it("scrolls hovered marquee row with keyboard ArrowLeft and ArrowRight", () => {
    const { container } = render(<App />);
    const rows = Array.from(container.querySelectorAll<HTMLDivElement>(".marquee-row"));
    expect(rows).toHaveLength(3);
    expect(rows.map((row) => row.dataset.reveal)).toEqual([
      "from-right",
      "from-left",
      "from-right",
    ]);

    const scrollBySpies = rows.map((row) => {
      const spy = vi.fn();
      row.scrollBy = spy;
      return spy;
    });

    fireEvent.pointerEnter(rows[0]);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(scrollBySpies[0]).toHaveBeenCalledWith({ left: 280, behavior: "smooth" });
    expect(scrollBySpies[1]).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(scrollBySpies[0]).toHaveBeenCalledWith({ left: -280, behavior: "smooth" });
    fireEvent.pointerLeave(rows[0]);
  });

  it("navigates case modal with touch swipe and wraps across boundaries", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: `Подробнее: ${CASE_STUDIES[0].name}` }));
    const viewport = document.querySelector(".case-detail-viewport") as HTMLElement;
    expect(viewport).toBeInTheDocument();
    expect(screen.getByText(`1 / ${CASE_STUDIES.length}`)).toBeInTheDocument();

    // Свайп влево перелистывает вперёд (1 -> 2).
    fireEvent.touchStart(viewport, { touches: [{ clientX: 280, clientY: 200 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientX: 140, clientY: 205 }] });
    fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 140, clientY: 205 }] });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[1].name })).toBeInTheDocument();
    expect(screen.getByText(`2 / ${CASE_STUDIES.length}`)).toBeInTheDocument();

    // Свайп вправо возвращает назад (2 -> 1).
    fireEvent.touchStart(viewport, { touches: [{ clientX: 120, clientY: 200 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientX: 260, clientY: 204 }] });
    fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 260, clientY: 204 }] });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    expect(screen.getByText(`1 / ${CASE_STUDIES.length}`)).toBeInTheDocument();

    // Свайп вправо с первого слайда переходит на последний (1 -> 5).
    fireEvent.touchStart(viewport, { touches: [{ clientX: 100, clientY: 200 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientX: 250, clientY: 200 }] });
    fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 250, clientY: 200 }] });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[CASE_STUDIES.length - 1].name })).toBeInTheDocument();
    expect(screen.getByText(`${CASE_STUDIES.length} / ${CASE_STUDIES.length}`)).toBeInTheDocument();

    // Свайп влево с последнего слайда переходит на первый (5 -> 1).
    fireEvent.touchStart(viewport, { touches: [{ clientX: 260, clientY: 200 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientX: 100, clientY: 200 }] });
    fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 100, clientY: 200 }] });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    expect(screen.getByText(`1 / ${CASE_STUDIES.length}`)).toBeInTheDocument();
  });

  it("ignores short horizontal swipe, vertical scroll, and multi-touch gestures in case modal", () => {
    const nowSpy = vi.spyOn(performance, "now");
    try {
      render(<App />);
      fireEvent.click(screen.getByRole("button", { name: `Подробнее: ${CASE_STUDIES[0].name}` }));
      const viewport = document.querySelector(".case-detail-viewport") as HTMLElement;
      const track = document.querySelector(".case-detail-track") as HTMLElement;

      // Короткий медленный горизонтальный свайп ниже порога возвращается назад.
      nowSpy.mockReturnValue(1000);
      fireEvent.touchStart(viewport, { touches: [{ clientX: 200, clientY: 200 }] });
      nowSpy.mockReturnValue(1250);
      fireEvent.touchMove(viewport, { touches: [{ clientX: 162, clientY: 200 }] });
      nowSpy.mockReturnValue(1500);
      fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 162, clientY: 200 }] });
      expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
      expect(track.style.transform).toBe("translate3d(-100%, 0, 0)");

      // Вертикальная прокрутка не переключает кейс.
      nowSpy.mockReturnValue(2000);
      fireEvent.touchStart(viewport, { touches: [{ clientX: 200, clientY: 300 }] });
      nowSpy.mockReturnValue(2100);
      fireEvent.touchMove(viewport, { touches: [{ clientX: 215, clientY: 160 }] });
      nowSpy.mockReturnValue(2200);
      fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 215, clientY: 160 }] });
      expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();

      // Мультитач (pinch/zoom двумя пальцами) отменяет свайп и не переключает кейс.
      nowSpy.mockReturnValue(3000);
      fireEvent.touchStart(viewport, { touches: [{ clientX: 260, clientY: 200 }] });
      nowSpy.mockReturnValue(3050);
      fireEvent.touchMove(viewport, {
        touches: [
          { clientX: 120, clientY: 200 },
          { clientX: 280, clientY: 210 },
        ],
      });
      nowSpy.mockReturnValue(3100);
      fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 120, clientY: 200 }] });
      expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    } finally {
      nowSpy.mockRestore();
    }
  });

  it("blurs modal arrows on touch tap while preserving focus for keyboard activation", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: `Подробнее: ${CASE_STUDIES[0].name}` }));

    const nextBtn = screen.getByRole("button", { name: "Следующий проект" });
    const prevBtn = screen.getByRole("button", { name: "Предыдущий проект" });

    // Тап по кнопке «вперёд» снимает фокус даже при click с detail: 0.
    fireEvent.touchStart(nextBtn, { touches: [{ clientX: 350, clientY: 760 }] });
    nextBtn.focus();
    fireEvent.touchEnd(nextBtn, { changedTouches: [{ clientX: 350, clientY: 760 }] });
    fireEvent.click(nextBtn, { detail: 0 });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[1].name })).toBeInTheDocument();
    await waitFor(() => {
      expect(nextBtn).not.toHaveFocus();
    });

    // Тап по кнопке «назад» также снимает фокус.
    fireEvent.touchStart(prevBtn, { touches: [{ clientX: 120, clientY: 760 }] });
    prevBtn.focus();
    fireEvent.touchEnd(prevBtn, { changedTouches: [{ clientX: 120, clientY: 760 }] });
    fireEvent.click(prevBtn, { detail: 0 });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[0].name })).toBeInTheDocument();
    await waitFor(() => {
      expect(prevBtn).not.toHaveFocus();
    });

    // Клавиатурная активация Enter сохраняет фокус на стрелке.
    nextBtn.focus();
    expect(nextBtn).toHaveFocus();
    fireEvent.keyDown(nextBtn, { key: "Enter" });
    fireEvent.click(nextBtn, { detail: 0 });
    expect(screen.getByRole("dialog", { name: CASE_STUDIES[1].name })).toBeInTheDocument();
    expect(nextBtn).toHaveFocus();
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
