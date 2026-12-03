import { expect, it } from 'vitest';
import { getEdgeLabelSize } from '../../src/lib/edgeLabelLayout';
it('uses default or authored width and reserves height for wrapped text', () => {
    expect(getEdgeLabelSize(undefined, '')).toEqual({ width: 200, height: 30 });
    expect(getEdgeLabelSize({ id: 'c', label: '' }, 'Text').width).toBe(200);
    expect(getEdgeLabelSize({ id: 'c', label: '', render_hints: { editor: { labelWidth: 80 } } }, 'x'.repeat(100))).toEqual({ width: 80, height: 192 });
});
