import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import Legal from '@/components/Pages/Legal'
import {renderWithIntl} from '../test-utils'

describe('Legal page', () => {
  it('renders the legal notice sections and external references', () => {
    renderWithIntl(<Legal />)

    expect(screen.getByRole('heading', {name: 'Legal Notice', level: 1})).toBeInTheDocument()
    expect(screen.getByText('Last updated: 28 December 2026')).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: '1. Site owner'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: '3. Intellectual property'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: '6. Governing law and jurisdiction'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'contact page'})).toHaveAttribute('href', '/contact')
    expect(screen.getAllByRole('link', {name: 'Mana Codex'}).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', {name: 'Mana Codex'})[0]).toHaveAttribute('href', 'https://www.mana-codex.com/')
  })
})
