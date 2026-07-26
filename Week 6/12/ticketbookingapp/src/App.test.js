import { render, screen } from '@testing-library/react';
import App from './App';

test('renders guest page by default', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /please sign up/i })).toBeInTheDocument();
});
