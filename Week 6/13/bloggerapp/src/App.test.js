import { render, screen } from '@testing-library/react';
import App from './App';

test('renders blogger layout', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /course details/i })).toBeInTheDocument();
});
