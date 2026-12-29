import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "./App";
import { PROFILE, PROJECTS } from "./data/portfolio";

describe("Portfolio App", () => {
  it("renders profile identity, skip link, and resume link", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: "Перейти к основному содержимому" })
    ).toHaveAttribute("href", "#main-content");
    expect(
      screen.getByRole("heading", { level: 1, name: PROFILE.name })
    ).toBeInTheDocument();
    expect(screen.getByText(PROFILE.role)).toBeInTheDocument();

    const resumeLinks = screen.getAllByRole("link", { name: /резюме/i });
    expect(resumeLinks[0]).toHaveAttribute("href", PROFILE.resumeUrl);
  });

  it("filters projects by category and announces count", () => {
    render(<App />);
    const liveCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
    const fullstackCount = PROJECTS.filter((p) => p.category === "fullstack").length;
    const aiCount = PROJECTS.filter((p) => p.category === "ai").length;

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
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe("light");
  });
});
