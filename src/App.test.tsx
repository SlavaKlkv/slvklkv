import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";
import { getPortfolio, PROFILE, PROJECTS } from "./data/portfolio";

describe("Portfolio App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("renders profile identity, skip link, and resume link", () => {
    const { container } = render(<App />);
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
    expect(screen.queryByText(/Образование/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "MP Autolisting" })
    ).toBeInTheDocument();
  });

  it("filters projects by category and announces count", () => {
    render(<App />);
    const liveCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
    const fullstackCount = PROJECTS.filter(
      (p) => p.category === "fullstack"
    ).length;
    const aiCount = PROJECTS.filter((p) => p.category === "ai").length;

    expect(screen.getAllByRole("link", { name: /Исходный код/i })).toHaveLength(liveCount);
    fireEvent.click(screen.getByRole("button", { name: /Все проекты/i }));
    expect(screen.getAllByRole("link", { name: /Исходный код/i })).toHaveLength(PROJECTS.length);

    fireEvent.click(screen.getByRole("button", { name: /С демо/i }));
    expect(screen.getAllByRole("link", { name: /Исходный код/i })).toHaveLength(
      liveCount
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      `Показано проектов: ${liveCount}`
    );

    fireEvent.click(screen.getByRole("button", { name: /Fullstack и UI/i }));
    expect(screen.getAllByRole("link", { name: /Исходный код/i })).toHaveLength(
      fullstackCount
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      `Показано проектов: ${fullstackCount}`
    );

    fireEvent.click(screen.getByRole("button", { name: /AI и агенты/i }));
    expect(screen.getAllByRole("link", { name: /Исходный код/i })).toHaveLength(
      aiCount
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      `Показано проектов: ${aiCount}`
    );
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
    expect(container.querySelector(".hero-role")).toHaveTextContent(
      en.profile.role
    );
    expect(screen.queryByText(/Open to offers/i)).not.toBeInTheDocument();
    const enResumeLinks = screen.getAllByRole("link", {
      name: "Resume",
    });
    expect(enResumeLinks).toHaveLength(2);
    expect(enResumeLinks[0]).toHaveAttribute("href", en.profile.resumeUrl);
    expect(
      screen.getByRole("button", { name: en.ui.theme.light })
    ).toBeInTheDocument();

    const aiCount = en.projects.filter((p) => p.category === "ai").length;
    fireEvent.click(
      screen.getByRole("button", { name: new RegExp(en.ui.projects.categories.ai, "i") })
    );
    expect(screen.getAllByRole("link", { name: /Source code of/i })).toHaveLength(
      aiCount
    );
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
