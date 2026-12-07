import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Input } from '../src/input/Input';

// Just enough DOM for Input: keyboard events on window, no touch, no gamepad.
const win = new EventTarget();
const doc = new EventTarget();
const canvas = new EventTarget() as unknown as HTMLCanvasElement;

beforeAll(() => {
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', doc);
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  vi.stubGlobal('navigator', { getGamepads: () => [] });
});
afterAll(() => vi.unstubAllGlobals());

function press(code: string): void {
  const down = Object.assign(new Event('keydown'), { code });
  const up = Object.assign(new Event('keyup'), { code });
  win.dispatchEvent(down);
  win.dispatchEvent(up);
}

describe('input', () => {
  it('latches a tap until the next step reads it', () => {
    const input = new Input(canvas, {} as HTMLElement);
    input.enabled = true;
    press('Space');
    expect(input.sample().jumpPressed).toBe(true);
    expect(input.sample().jumpPressed).toBe(false);
  });

  it('drops presses made in menus or while paused', () => {
    const input = new Input(canvas, {} as HTMLElement);
    // Space picks a level from the menu, before play starts.
    press('Space');
    press('ShiftLeft');
    input.enabled = true;
    let c = input.sample();
    expect(c.jumpPressed).toBe(false);
    expect(c.dashPressed).toBe(false);

    // Space on the "Resume" button.
    input.enabled = false;
    press('Space');
    input.enabled = true;
    c = input.sample();
    expect(c.jumpPressed).toBe(false);
  });
});
