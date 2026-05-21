import { render, screen } from '@testing-library/react';
import App from './App';

// Mock IntersectionObserver for JSDOM environment
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe(element) {
    // Instantly simulate element entering viewport so it displays in tests
    this.callback([{ isIntersecting: true, target: element }]);
  }
  unobserve() {}
  disconnect() {}
};

// Mock react-router-dom to prevent Jest ESM resolution errors in Create React App
jest.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }) => <div data-testid="browser-router">{children}</div>,
  Routes: ({ children }) => <div data-testid="routes">{children}</div>,
  Route: ({ path, element }) => <div data-testid={`route-${path}`}>{element}</div>,
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
  useNavigate: () => jest.fn(),
  useLocation: () => ({ pathname: '/' }),
}), { virtual: true });

test('renders botanical brews navbar brand logo', () => {
  render(<App />);
  const logoElement = screen.getByText(/Botanical Brews/i);
  expect(logoElement).toBeInTheDocument();
});


