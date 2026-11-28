import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
  configurable: true,
  value() {
    return {
      width: 100,
      height: 20,
      top: 10,
      left: 10,
      right: 110,
      bottom: 30,
      x: 10,
      y: 10,
      toJSON: () => {},
    };
  },
});

afterEach(() => {
  cleanup();
});
