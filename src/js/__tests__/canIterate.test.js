import { canIterate } from '../index.js';

describe('canIterate', () => {
  test.each([
    [
      null, false
    ],
    [
      undefined, false
    ],
    [
      [], true
    ],
    [
      'hello', true
    ],
    [
      new Map(), true
    ],
    [
      new Set(), true
    ],
    [
      {}, false
    ],
    [
      123, false
    ],
    [
      true, false
    ],
  ])('при value = %p, ожидается %p', (value, expected) => {
    expect(canIterate(value)).toBe(expected);
  });
});