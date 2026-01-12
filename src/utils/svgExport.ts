export function serializeSvg(svgElement: SVGSVGElement): string {
  return new XMLSerializer().serializeToString(svgElement);
}

export function downloadTextFile(filename: string, text: string, mimeType: string) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export function downloadSvg(svg: SVGSVGElement, filename: string) {
  const svgText = serializeSvg(svg);
  downloadTextFile(filename, svgText, "image/svg+xml;charset=utf-8");
}
