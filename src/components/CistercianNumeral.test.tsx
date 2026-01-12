import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { CistercianNumeral } from "./CistercianNumeral";
import { NUMERAL_CENTER_SHIFT_X, STEM_X, STEM_TOP, STEM_BOTTOM, VIEWBOX_SIZE } from "../cistercian/numeralLayout";
import { PLACE_MARKS } from "../cistercian/placeMarks";

describe("CistercianNumeral", () => {
  it("renders an SVG with the correct viewBox", () => {
    const { container } = render(<CistercianNumeral value={1} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg).toHaveAttribute("viewBox", `0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`);
  });

  it("renders the stem line with correct coordinates", () => {
    const { container } = render(<CistercianNumeral value={1} />);
    const lines = Array.from(container.querySelectorAll("line"));

    const stemLine = lines.find(
      (line) =>
        line.getAttribute("x1") === String(STEM_X) &&
        line.getAttribute("x2") === String(STEM_X) &&
        line.getAttribute("y1") === String(STEM_TOP) &&
        line.getAttribute("y2") === String(STEM_BOTTOM)
    );

    expect(stemLine).toBeTruthy();
  });

  it("applies strokeWidth to all rendered lines (default and custom)", () => {
    const { container: cDefault } = render(<CistercianNumeral value={1992} />);
    cDefault.querySelectorAll("line").forEach((line) => {
      expect(line.getAttribute("stroke-width")).toBe("2");
    });

    const { container: cCustom } = render(<CistercianNumeral value={1992} strokeWidth={5} />);
    cCustom.querySelectorAll("line").forEach((line) => {
      expect(line.getAttribute("stroke-width")).toBe("5");
    });
  });

  it("positions the whole numeral group with the center shift", () => {
    const { container } = render(<CistercianNumeral value={1234} />);
    const wrapper = container.querySelector("svg > g");
    expect(wrapper).toBeTruthy();
    expect(wrapper).toHaveAttribute("transform", `translate(${NUMERAL_CENTER_SHIFT_X} 0)`);
  });

  it("uses correct transforms for each mirrored place group", () => {
    const { container } = render(<CistercianNumeral value={1234} />);
    const wrapper = container.querySelector("svg > g") as SVGGElement;
    expect(wrapper).toBeTruthy();

    const innerGroups = Array.from(wrapper.querySelectorAll(":scope > g"));
    expect(innerGroups).toHaveLength(3);

    const [tensGroup, hundredsGroup, thousandsGroup] = innerGroups;

    expect(tensGroup).toHaveAttribute("transform", `translate(${2 * STEM_X} 0) scale(-1 1)`);
    expect(hundredsGroup).toHaveAttribute("transform", `translate(0 ${VIEWBOX_SIZE}) scale(1 -1)`);
    expect(thousandsGroup).toHaveAttribute("transform", `translate(${2 * STEM_X} ${VIEWBOX_SIZE}) scale(-1 -1)`);
  });

  it("renders at least one expected mark segment for digit 1", () => {
    const seg = PLACE_MARKS[1][0];
    expect(seg).toBeTruthy();

    const { container } = render(<CistercianNumeral value={1} />);
    const lines = Array.from(container.querySelectorAll("line"));

    const matching = lines.find(
      (line) =>
        line.getAttribute("x1") === String(seg.x1) &&
        line.getAttribute("y1") === String(seg.y1) &&
        line.getAttribute("x2") === String(seg.x2) &&
        line.getAttribute("y2") === String(seg.y2)
    );

    expect(matching).toBeTruthy();
  });
});
