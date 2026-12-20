// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portpavilion title', () => {
    render(<App />);
    const titleElement = screen.getByText(/portpavilion/i);
    expect(titleElement).toBeInTheDocument();
});
