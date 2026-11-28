import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "../App";
import About from "../pages/About";
import Portfolio from "../pages/Portfolio";
import Contact from "../pages/Contact";
import Resume from "../pages/Resume";
import ErrorPage from "../pages/Error";
import Project from "../components/Project";
import { navigationItems } from "../data/siteData";

function renderRoute(path) {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        element: <App />,
        children: [
          { index: true, element: <About /> },
          { path: "portfolio", element: <Portfolio /> },
          { path: "contact", element: <Contact /> },
          { path: "resume", element: <Resume /> },
          { path: "*", element: <ErrorPage isNotFound /> },
        ],
      },
    ],
    { initialEntries: [path] },
  );

  return render(<RouterProvider router={router} />);
}

describe("lowercase application routes", () => {
  it("uses canonical lowercase navigation paths", () => {
    expect(navigationItems.map(({ path }) => path)).toEqual([
      "/",
      "/portfolio",
      "/resume",
      "/contact",
    ]);
  });

  it("renders the portfolio route", () => {
    renderRoute("/portfolio");
    expect(
      screen.getByRole("heading", { name: "Selected Projects" }),
    ).toBeInTheDocument();
  });

  it("renders a dedicated not-found page", () => {
    renderRoute("/missing-page");
    expect(
      screen.getByRole("heading", { name: "Page Not Found" }),
    ).toBeInTheDocument();
  });

  it("makes the main content a keyboard focus target", () => {
    renderRoute("/contact");
    expect(document.getElementById("main-content")).toHaveAttribute(
      "tabindex",
      "-1",
    );
  });

  it("updates document titles for every canonical route", () => {
    renderRoute("/");
    expect(document.title).toBe("Dan Musser | Product Leader");

    renderRoute("/portfolio");
    expect(document.title).toBe("Projects | Dan Musser");

    renderRoute("/resume");
    expect(document.title).toBe("Resume | Dan Musser");

    renderRoute("/contact");
    expect(document.title).toBe("Contact | Dan Musser");
  });

  it("uses the fallback title for unknown paths", () => {
    renderRoute("/unknown");
    expect(document.title).toBe("Page Not Found | Dan Musser");
  });
});

describe("project cards", () => {
  it("renders project image dimensions and repository action", () => {
    render(
      <Project
        imgSrc="/test.png"
        title="Test Project"
        description="Test description"
        projectLink="https://example.com/project"
        repositoryLink="https://example.com/repository"
      />,
    );

    const image = screen.getByRole("img", {
      name: "Screenshot of Test Project",
    });
    expect(image).toHaveAttribute("width", "640");
    expect(image).toHaveAttribute("height", "360");
    expect(screen.getByRole("link", { name: "View source" })).toHaveAttribute(
      "href",
      "https://example.com/repository",
    );
  });
});
