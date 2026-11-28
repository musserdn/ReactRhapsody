import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

vi.mock("bootstrap/js/dist/nav-overflow.js", () => ({
  default: {
    getOrCreateInstance: vi.fn(() => ({ dispose: vi.fn() })),
  },
}));

import Header from "../components/Header";
import Footer from "../components/Footer";
import NavTabs from "../components/NavTabs";
import Project from "../components/Project";

describe("shared components", () => {
  it("renders header links", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /I build products/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explore My Work" }),
    ).toHaveAttribute("href", "/portfolio");
    expect(
      screen.getByRole("link", { name: "View My Resume" }),
    ).toHaveAttribute("href", "/resume");
  });

  it("renders footer social links and brand icon classes", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("link", { name: "GitHub profile" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "LinkedIn profile" }),
    ).toBeInTheDocument();
  });

  it("renders active and inactive navigation links", () => {
    render(
      <MemoryRouter initialEntries={["/portfolio"]}>
        <NavTabs />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Portfolio" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("renders a live project card", () => {
    render(
      <MemoryRouter>
        <Project
          imgSrc="/project.png"
          title="Live"
          description="Live project"
          projectLink="https://example.com/live"
        />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("link", { name: "View Live live project" }),
    ).toHaveAttribute("href", "https://example.com/live");
  });

  it("renders repository-only and missing-live-project variants", () => {
    const { rerender } = render(
      <MemoryRouter>
        <Project
          imgSrc="/repo.png"
          title="Repo"
          description="Source"
          projectLink="https://github.com/repo"
          repositoryLink="https://github.com/repo"
        />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("link", { name: "View Repo repository" }),
    ).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <Project
          imgSrc="/none.png"
          title="No link"
          description="No live link"
        />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "No link" }),
    ).toBeInTheDocument();
  });

  it("renders a separate repository action", () => {
    render(
      <MemoryRouter>
        <Project
          imgSrc="/app.png"
          title="App"
          description="Description"
          projectLink="https://example.com/app"
          repositoryLink="https://github.com/app"
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "View source" })).toHaveAttribute(
      "href",
      "https://github.com/app",
    );
  });

  it("accepts nav interaction after initialization", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <NavTabs />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole("link", { name: "Portfolio" }));
  });
});
