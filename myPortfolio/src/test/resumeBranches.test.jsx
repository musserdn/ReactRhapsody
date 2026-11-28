import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

const html2canvasProMock = vi.hoisted(() => vi.fn());

vi.mock("html2canvas-pro", () => ({ default: html2canvasProMock }));
vi.mock("jspdf", () => ({
  jsPDF: vi.fn(function MockJsPDF() {
    this.addImage = vi.fn();
    this.link = vi.fn();
    this.save = vi.fn();
  }),
}));

import Resume from "../pages/Resume";

describe("Resume defensive and alternate branches", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    html2canvasProMock.mockImplementation(async (_element, options) => {
      if (options?.onclone) {
        const clone = document.cloneNode(true);
        options.onclone(clone);
      }
      return {
        width: 1200,
        height: 800,
        toDataURL: vi.fn(() => "data:image/jpeg;base64,test"),
      };
    });
  });

  it("covers reveal contact alternate states", async () => {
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

  it("covers PDF height-fit and success branches", async () => {
    html2canvasProMock.mockResolvedValue({
      width: 800,
      height: 1200,
      toDataURL: vi.fn(() => "data:image/jpeg;base64,tall"),
    });

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("does not start a PDF while generating", async () => {
    html2canvasProMock.mockImplementation(() => new Promise(() => {}));
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    await user.click(screen.getByRole("button", { name: "Generating…" }));
  });

  it("covers PDF failure and cleanup", async () => {
    const captureError = new Error("Failure");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    html2canvasProMock.mockRejectedValueOnce(captureError);
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(captureError);
    consoleError.mockRestore();
  });

  it("handles unrecognized contact controls and absent Leadership section", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    const otherContact = document.createElement("button");
    otherContact.type = "button";
    otherContact.setAttribute("aria-label", "Other contact option");
    otherContact.textContent = "Other";
    container.querySelector(".resume-contact-list")?.append(otherContact);

    const leadershipHeading = within(container).getByRole("heading", {
      name: "Leadership Approach",
    });
    leadershipHeading.closest("section")?.remove();

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables the download control while generating and then completes", async () => {
    let finishCapture;
    html2canvasProMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          finishCapture = () =>
            resolve({
              width: 1200,
              height: 800,
              toDataURL: vi.fn(() => "data:image/jpeg;base64,pending"),
            });
        }),
    );
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Resume />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Download Resume" }));
    expect(screen.getByRole("button", { name: "Generating…" })).toBeDisabled();

    await act(async () => {
      finishCapture();
    });

    expect(screen.getByRole("button", { name: "Download Resume" })).toBeEnabled();
  });
});
