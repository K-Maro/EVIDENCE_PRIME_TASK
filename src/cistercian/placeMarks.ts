import { STEM_X, MARK_X, MARK_Y_TOP, MARK_Y_MIDDLE } from "./numeralLayout";

export type MarkSegment = { x1: number; y1: number; x2: number; y2: number };

export const PLACE_MARKS: Record<number, MarkSegment[]> = {
  0: [],
  1: [{ x1: STEM_X, y1: MARK_Y_TOP, x2: MARK_X, y2: MARK_Y_TOP }],
  2: [{ x1: STEM_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_MIDDLE }],
  3: [{ x1: STEM_X, y1: MARK_Y_TOP, x2: MARK_X, y2: MARK_Y_MIDDLE }],
  4: [{ x1: STEM_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP }],
  5: [
    { x1: STEM_X, y1: MARK_Y_TOP, x2: MARK_X, y2: MARK_Y_TOP },
    { x1: STEM_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP },
  ],
  6: [{ x1: MARK_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP }],
  7: [
    { x1: STEM_X, y1: MARK_Y_TOP, x2: MARK_X, y2: MARK_Y_TOP },
    { x1: MARK_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP },
  ],
  8: [
    { x1: STEM_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_MIDDLE },
    { x1: MARK_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP },
  ],
  9: [
    { x1: STEM_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_MIDDLE },
    { x1: STEM_X, y1: MARK_Y_TOP, x2: MARK_X, y2: MARK_Y_TOP },
    { x1: MARK_X, y1: MARK_Y_MIDDLE, x2: MARK_X, y2: MARK_Y_TOP },
  ],
};
