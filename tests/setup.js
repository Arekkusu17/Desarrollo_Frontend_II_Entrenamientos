import '@testing-library/jest-dom';
import { setupServer } from 'msw/node';
import { handlers } from '../src/mocks/handlers.js';

export const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
    server.resetHandlers();
    window.localStorage.clear();
});
afterAll(() => server.close());

Object.defineProperty(window.HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value() {},
});
