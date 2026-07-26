import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cricket app heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /list of players/i })).toBeInTheDocument();
});
