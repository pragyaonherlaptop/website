import '@testing-library/jest-dom';

// jsdom does not provide IntersectionObserver; provide a minimal mock.
class MockIntersectionObserver {
  constructor(callback) {
    this._callback = callback;
  }
  observe(target) {
    // Immediately mark as intersecting so fade-in sections become visible in tests.
    this._callback([{ isIntersecting: true, target }]);
  }
  unobserve() {}
  disconnect() {}
}

if (typeof window !== 'undefined' && !window.IntersectionObserver) {
  window.IntersectionObserver = MockIntersectionObserver;
}

// Some environments may have it undefined on global as well.
if (typeof global !== 'undefined' && !global.IntersectionObserver) {
  global.IntersectionObserver = MockIntersectionObserver;
}

// Silence window.matchMedia errors if any library queries it.
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = () => ({
    matches: false,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}
