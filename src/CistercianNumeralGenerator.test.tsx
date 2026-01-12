import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CistercianNumeralGenerator from "./CistercianNumeralGenerator";

vi.mock("./utils/svgExport", () => ({
  downloadSvg: vi.fn(),
}));
import { downloadSvg } from "./utils/svgExport";

describe("CistercianNumeralGenerator (integration)", () => {
  it("renders initial valid state with preview and enabled download", () => {
    render(<CistercianNumeralGenerator />);

    const input = screen.getByLabelText(/enter a number/i);
    const button = screen.getByRole("button", { name: /download svg/i });

    expect(input).toHaveValue("1992");
    expect(button).toBeEnabled();

    expect(document.querySelector(".error")).toBeNull();

    expect(document.querySelector("svg")).toBeTruthy();
  });

  it("shows validation error container and disables download for invalid input", async () => {
    const user = userEvent.setup();
    render(<CistercianNumeralGenerator />);

    const input = screen.getByLabelText(/enter a number/i);
    const button = screen.getByRole("button", { name: /download svg/i });

    await user.clear(input);
    await user.type(input, "0");

    expect(screen.getByText(/number must be ≥ 1/i)).toBeInTheDocument();

    const errorEl = document.querySelector(".error");
    expect(errorEl).toBeTruthy();
    expect(errorEl).toHaveTextContent("Number must be ≥ 1.");

    expect(button).toBeDisabled();
    expect(document.querySelector("svg")).toBeNull();
    expect(screen.getByText(/enter a number/i)).toBeInTheDocument();
  });

  it("downloads SVG with correct filename when clicking download", async () => {
    const user = userEvent.setup();
    render(<CistercianNumeralGenerator />);

    const button = screen.getByRole("button", { name: /download svg/i });
    await user.click(button);

    expect(downloadSvg).toHaveBeenCalledTimes(1);
    const [svg, filename] = (downloadSvg as any).mock.calls[0];

    expect(svg).toBeInstanceOf(SVGSVGElement);
    expect(filename).toBe("cistercian-1992.svg");
  });
});
