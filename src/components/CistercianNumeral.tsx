import { VIEWBOX_SIZE, STEM_X, STEM_TOP, STEM_BOTTOM, NUMERAL_CENTER_SHIFT_X } from "../cistercian/numeralLayout";
import { splitIntoPlaces } from "../cistercian/digitExtraction";
import { CistercianMarks } from "./CistercianMarks";

interface CistercianNumeralProps {
  value: number;
  strokeWidth?: number;
}

export function CistercianNumeral({ value, strokeWidth = 2 }: CistercianNumeralProps) {
  const { ones, tens, hundreds, thousands } = splitIntoPlaces(value);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <g transform={`translate(${NUMERAL_CENTER_SHIFT_X} 0)`}>
        <line
          x1={STEM_X}
          y1={STEM_TOP}
          x2={STEM_X}
          y2={STEM_BOTTOM}
          stroke="black"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <CistercianMarks digit={ones} strokeWidth={strokeWidth} />

        <g transform={`translate(${2 * STEM_X} 0) scale(-1 1)`}>
          <CistercianMarks digit={tens} strokeWidth={strokeWidth} />
        </g>

        <g transform={`translate(0 ${VIEWBOX_SIZE}) scale(1 -1)`}>
          <CistercianMarks digit={hundreds} strokeWidth={strokeWidth} />
        </g>

        <g transform={`translate(${2 * STEM_X} ${VIEWBOX_SIZE}) scale(-1 -1)`}>
          <CistercianMarks digit={thousands} strokeWidth={strokeWidth} />
        </g>
      </g>
    </svg>
  );
}
