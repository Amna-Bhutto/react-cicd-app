import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

test('renders the heading', () => {
  render(<App />)
  expect(screen.getByText('CI/CD Demo App v2')).toBeInTheDocument()
})

test('shows name and roll number', () => {
  render(<App />)
  expect(screen.getByText(/24SP-059-CS/)).toBeInTheDocument()
})

test('button increments the counter', () => {
  render(<App />)
  const btn = screen.getByRole('button')
  fireEvent.click(btn)
  expect(btn).toHaveTextContent('Count: 1')
})
