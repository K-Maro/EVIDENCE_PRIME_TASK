import React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";

import { PLACE_MARKS } from "../cistercian/placeMarks";
import { CistercianMarks } from "./CistercianMarks";

function renderInSvg(children: React.ReactNode) {
  return render(<svg>{children}</svg>);
}

describe("CistercianMarks", () => {
  it("renders no lines for digit 0", () => {
    const { container } = renderInSvg(<CistercianMarks digit={0} strokeWidth={3} />);
    expect(container.querySelectorAll("line")).toHaveLength(0);
  });

  it("renders the same number of lines as PLACE_MARKS[digit]", () => {
    const digit = 9;
    const { container } = renderInSvg(<CistercianMarks digit={digit} strokeWidth={2} />);
    expect(container.querySelectorAll("line")).toHaveLength(PLACE_MARKS[digit].length);
  });

  it("applies strokeWidth and coordinates to rendered lines", () => {
    const digit = 2;
    const seg = PLACE_MARKS[digit][0];

    const { container } = renderInSvg(<CistercianMarks digit={digit} strokeWidth={7} />);
    const line = container.querySelector("line") as SVGLineElement;

    expect(line).toBeInTheDocument();
    expect(line.getAttribute("stroke-width")).toBe("7");

    expect(line.getAttribute("x1")).toBe(String(seg.x1));
    expect(line.getAttribute("y1")).toBe(String(seg.y1));
    expect(line.getAttribute("x2")).toBe(String(seg.x2));
    expect(line.getAttribute("y2")).toBe(String(seg.y2));
  });
});
