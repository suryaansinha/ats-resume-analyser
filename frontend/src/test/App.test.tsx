import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from '../App'
import React from 'react'

test('renders app title', () => {
  render(<App />)
  const titleElement = screen.getByText(/ATS Resume Analyser/i)
  expect(titleElement).toBeInTheDocument()
})
