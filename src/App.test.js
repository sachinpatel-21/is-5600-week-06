import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders products header', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );

  const productsLink = screen.getByText(/Products/i);
  expect(productsLink).toBeInTheDocument();
});
