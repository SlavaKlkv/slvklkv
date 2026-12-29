import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "./App";
import { PROFILE, PROJECTS } from "./data/portfolio";

describe("Portfolio App", () => {
  it("renders profile identity and resume link", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: PROFILE.name })).toBeInTheDocument();
    expect(screen.getByText(PROFILE.role)).toBeInTheDocument();

    const resumeLinks = screen.getAllByRole("link", { name: /резюме/i });
    expect(resumeLinks[0]).toHaveAttribute("href", PROFILE.resumeUrl);
  });

  it("filters projects by category", () => {
    render(<App />);
    const aiCount = PROJECTS.filter((p) => p.category === "ai").length;

    fireEvent.click(screen.getByRole("button", { name: "AI и агенты" }));
    const codeLinks = screen.getAllByRole("link", { name: "Code" });
    expect(codeLinks).toHaveLength(aiCount);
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
