import React from "react";
import { downloadSvg } from "../utils/svgExport";
import { clampToNumeralRange } from "../cistercian/digitExtraction";

export function useExportSvg(previewRef: React.RefObject<HTMLDivElement | null>, value: number) {
  const handleExport = React.useCallback(() => {
    const svg = previewRef.current?.querySelector("svg");
    if (!svg) return;

    const safeValue = clampToNumeralRange(value);
    downloadSvg(svg, `cistercian-${safeValue}.svg`);
  }, [previewRef, value]);

  return { handleExport };
}
