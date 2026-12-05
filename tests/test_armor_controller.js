import { controller } from '../skills/battle-training/armor-controller-v2.js';

describe('Armor Controller', () => {
  test('tick should return valid orders', () => {
    const mockTick = {
      units: [{ id: 1, kind: 'mbt', alive: true, x: 0, y: 0, heading: 0 }],
      objectives: [{ x: 100, y: 100, radius: 10, weight: 1, owner: 0, state: 'empty' }],
      contacts: [{ id: 2, kind: 'apc', x: 200, y: 200, hpFrac: 1, heading: 0, speed: 10, seenBy: [1] }]
    };
    expect(() => controller.tick(mockTick)).not.toThrow();
    const orders = controller.tick(mockTick);
    expect(Array.isArray(orders)).toBe(true);
  });
});