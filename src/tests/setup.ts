import '@testing-library/jest-dom/vitest';

Object.defineProperty(Element.prototype, 'animate', {
  writable: true,
  value: () => ({
    cancel: () => {},
    finish: () => {},
    play: () => {},
    pause: () => {}
  })
});
