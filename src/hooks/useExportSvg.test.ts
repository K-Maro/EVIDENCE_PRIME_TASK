import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useExportSvg } from "./useExportSvg";

vi.mock("../utils/svgExport", () => ({
  downloadSvg: vi.fn(),
}));

import { downloadSvg } from "../utils/svgExport";

describe("useExportSvg", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("does nothing when previewRef.current is null", () => {
    const previewRef = { current: null } as React.RefObject<HTMLDivElement | null>;

    const { result } = renderHook(() => useExportSvg(previewRef, 123));

    act(() => {
      result.current.handleExport();
    });

    expect(downloadSvg).not.toHaveBeenCalled();
  });

  it("does nothing when there is no svg inside the container", () => {
    const container = document.createElement("div");
    const previewRef = { current: container } as React.RefObject<HTMLDivElement | null>;

    const { result } = renderHook(() => useExportSvg(previewRef, 123));

    act(() => {
      result.current.handleExport();
    });

    expect(downloadSvg).not.toHaveBeenCalled();
  });

  it("calls downloadSvg with the svg element and expected filename", () => {
    const container = document.createElement("div");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    container.appendChild(svg);

    const previewRef = { current: container } as React.RefObject<HTMLDivElement | null>;

    const { result } = renderHook(() => useExportSvg(previewRef, 1992));

    act(() => {
      result.current.handleExport();
    });

    expect(downloadSvg).toHaveBeenCalledTimes(1);
    expect(downloadSvg).toHaveBeenCalledWith(svg, "cistercian-1992.svg");
  });

  it("clamps the value in the filename when value is out of range", () => {
    const container = document.createElement("div");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    container.appendChild(svg);

    const previewRef = { current: container } as React.RefObject<HTMLDivElement | null>;

    const { result } = renderHook(() => useExportSvg(previewRef, 999999));

    act(() => {
      result.current.handleExport();
    });

    expect(downloadSvg).toHaveBeenCalledTimes(1);
    expect(downloadSvg).toHaveBeenCalledWith(svg, "cistercian-9999.svg");
  });
});
