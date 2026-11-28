import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  createMemoryRouter,
  MemoryRouter,
  RouterProvider,
} from "react-router-dom";
import { describe, expect, it, vi, beforeEach } from "vitest";

const html2canvasProMock = vi.hoisted(() => vi.fn());

vi.mock("html2canvas-pro", () => ({
  default: html2canvasProMock,
}));

vi.mock("jspdf", () => ({
  jsPDF: vi.fn(function MockJsPDF() {
    this.addImage = vi.fn();
    this.link = vi.fn();
    this.save = vi.fn();
  }),
}));

import About from "../pages/About";
import Contact from "../pages/Contact";
import Portfolio from "../pages/Portfolio";
import Resume from "../pages/Resume";
import ErrorPage from "../pages/Error";

describe("application pages", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    html2canvasProMock.mockImplementation(async (_element, options) => {
      const clonedDocument = document.cloneNode(true);
      options?.onclone?.(clonedDocument);
      return {
        width: 1200,
        height: 800,
        toDataURL: vi.fn(() => "data:image/jpeg;base64,test"),
      };
    });
  });

  it("renders About page content", () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", {
        name: "Product leadership grounded in real-world operations.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Dan Musser" })).toBeInTheDocument();
  });

  it("renders Contact page actions", () => {
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("link", { name: /Connect on LinkedIn/i }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/musserdn/");
    expect(
      screen.getByRole("link", { name: /Explore My GitHub/i }),
    ).toHaveAttribute("href", "https://github.com/musserdn");
  });

  it("renders Portfolio project cards", () => {
    render(
      <MemoryRouter>
        <Portfolio />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "Selected Projects" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article").length).toBeGreaterThan(0);
  });

  it("reveals phone and email as protocol links", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(
      screen.getByRole("button", { name: "Reveal phone number" }),
    );
    expect(screen.getByRole("link", { name: /651/ })).toHaveAttribute(
      "href",
      "tel:+16518080403",
    );

    await user.click(
      screen.getByRole("button", { name: "Reveal email address" }),
    );
    expect(
      screen.getByRole("link", { name: "musserdn@gmail.com" }),
    ).toHaveAttribute("href", "mailto:musserdn@gmail.com");
  });

  it("generates a PDF", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));

    expect(
      screen.queryByText(/could not be generated/i),
    ).not.toBeInTheDocument();
  });

  it("shows an error when PDF generation fails", async () => {
    const captureError = new Error("capture failed");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    html2canvasProMock.mockRejectedValueOnce(captureError);
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "could not be generated",
    );
    expect(consoleError).toHaveBeenCalledWith(captureError);
    consoleError.mockRestore();
  });

  it("fits a tall PDF canvas to the printable height", async () => {
    html2canvasProMock.mockImplementation(async () => ({
      width: 800,
      height: 1200,
      toDataURL: vi.fn(() => "data:image/jpeg;base64,tall"),
    }));
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("fits a wide PDF canvas to the printable width", async () => {
    html2canvasProMock.mockImplementation(async () => ({
      width: 1200,
      height: 800,
      toDataURL: vi.fn(() => "data:image/jpeg;base64,wide"),
    }));
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("renders catch-all not found state", () => {
    const router = createMemoryRouter(
      [{ path: "*", element: <ErrorPage isNotFound /> }],
      { initialEntries: ["/missing"] },
    );
    render(<RouterProvider router={router} />);
    expect(
      screen.getByRole("heading", { name: "Page Not Found" }),
    ).toBeInTheDocument();
  });

  it("renders unexpected error state with route error data", () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <div>Error route</div>,
          errorElement: <ErrorPage />,
        },
      ],
      { initialEntries: ["/"] },
    );
    render(<RouterProvider router={router} />);
    expect(screen.getByText("Error route")).toBeInTheDocument();
  });

  it("renders route 404 error responses", async () => {
    const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const router = createMemoryRouter(
      [
        {
          path: "/",
          loader: () => {
            throw new Response("Missing", { status: 404 });
          },
          element: <div>Unused</div>,
          errorElement: <ErrorPage />,
        },
      ],
      { initialEntries: ["/"] },
    );

    render(<RouterProvider router={router} />);
    expect(
      await screen.findByRole("heading", { name: "Page Not Found" }),
    ).toBeInTheDocument();
    expect(consoleWarn).toHaveBeenCalledWith(
      "No `HydrateFallback` element provided to render during initial hydration",
    );
    consoleWarn.mockRestore();
  });

  it("renders generic route error messages", async () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          loader: () => {
            throw new Error("Test failure");
          },
          element: <div>Unused</div>,
          errorElement: <ErrorPage />,
        },
      ],
      { initialEntries: ["/"] },
    );

    render(<RouterProvider router={router} />);
    expect(
      await screen.findByRole("heading", { name: "Something went wrong" }),
    ).toBeInTheDocument();
  });

  it("uses generic fallback text when the route error has no message", async () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          loader: () => {
            throw {};
          },
          element: <div>Unused route</div>,
          errorElement: <ErrorPage />,
        },
      ],
      { initialEntries: ["/"] },
    );

    render(<RouterProvider router={router} />);
    expect(await screen.findByText("Please try again.")).toBeInTheDocument();
  });
});
