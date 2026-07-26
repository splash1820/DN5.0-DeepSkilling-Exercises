import { render, screen } from '@testing-library/react';
import App from './App';

test('renders event examples heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /event examples/i })).toBeInTheDocument();
});
