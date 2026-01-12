import { PLACE_MARKS } from "../cistercian/placeMarks";

export function CistercianMarks({ digit, strokeWidth }: { digit: number; strokeWidth: number }) {
  const segments = PLACE_MARKS[digit] ?? [];

  return (
    <>
      {segments.map((seg, i) => (
        <line
          key={i}
          x1={seg.x1}
          y1={seg.y1}
          x2={seg.x2}
          y2={seg.y2}
          stroke="black"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </>
  );
}
