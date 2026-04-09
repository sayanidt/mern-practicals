import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renders "Get started" heading', () => {
    render(<App />);
    const headingPrefix = screen.getByText(/Get started/i);
    expect(headingPrefix).toBeInTheDocument();
  });

  it('increments counter when button is clicked', () => {
    render(<App />);
    const buttonElement = screen.getByRole('button', { name: /Count is 0/i });
    expect(buttonElement).toBeInTheDocument();
    
    fireEvent.click(buttonElement);
    
    const incrementedButton = screen.getByRole('button', { name: /Count is 1/i });
    expect(incrementedButton).toBeInTheDocument();
  });
});
