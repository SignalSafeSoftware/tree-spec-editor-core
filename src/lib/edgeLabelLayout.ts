import type { EditorChoice } from '../model.js';
import { getChoiceEdgeHints } from './choiceEdgeHints.js';

export const DEFAULT_EDGE_LABEL_WIDTH = 200;
export const EDGE_LABEL_LINE_HEIGHT = 18;
export const EDGE_LABEL_GAP = 16;

/** Canvas-only width and conservative text-box estimate shared by routing and layout. */
export function getEdgeLabelSize(choice: EditorChoice | undefined, text: string) {
    const width = choice ? getChoiceEdgeHints(choice).labelWidth ?? DEFAULT_EDGE_LABEL_WIDTH : DEFAULT_EDGE_LABEL_WIDTH;
    const lines = Math.max(1, Math.ceil(text.length * 8 / width));
    return { width, height: lines * EDGE_LABEL_LINE_HEIGHT + 12 };
}
