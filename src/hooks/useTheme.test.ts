import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { useTheme } from "./useTheme";

describe("useTheme", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    window.localStorage.clear();
  });

  it("toggles from light to dark and persists the choice", () => {
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme();
    });

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("theme")).toBe("dark");
  });

  it("toggles from dark back to light", () => {
    document.documentElement.classList.add("dark");
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme();
    });

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("theme")).toBe("light");
  });

  it("never reads the DOM during render, only inside toggleTheme", () => {
    // Regresión: una versión anterior leía document.documentElement en el
    // render (vía useState(getInitialTheme)), lo que producía un hydration
    // mismatch real cuando el script anti-flash ya había aplicado la clase
    // "dark" antes de que React hidrate (ver DECISIONS.md, ADR-0004).
    document.documentElement.classList.add("dark");
    const { result } = renderHook(() => useTheme());

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(result.current).toEqual({ toggleTheme: expect.any(Function) });
  });
});
