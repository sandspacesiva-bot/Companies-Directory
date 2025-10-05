import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders companies directory', () => {
  render(<App />);
  const linkElement = screen.getByText(/companies directory/i);
  expect(linkElement).toBeInTheDocument();
});
