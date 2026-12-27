import {beforeEach, describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import Hero from '@/components/Layout/Hero'
import {navigationMocks} from '../mocks/next-navigation'
import {renderWithIntl} from '../test-utils'

const writeText = vi.fn()

describe('Hero', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {writeText},
      configurable: true
    })
    writeText.mockClear()
    writeText.mockResolvedValue(undefined)
  })

  it('renders the title, description, suffix and main badges', () => {
    renderWithIntl(
      <Hero
        badges={[{key: 'season', label: 'Season 2026', tone: 'gold'}]}
        description="Circuit overview"
        title="Lliga del Vallès"
        titleSuffix={<span>Legacy</span>}
      />
    )

    expect(screen.getByRole('heading', {name: /Lliga del Vallès/})).toBeInTheDocument()
    expect(screen.getByText('Legacy')).toBeInTheDocument()
    expect(screen.getByText('Circuit overview')).toBeInTheDocument()
    expect(screen.getByText('Season 2026')).toBeInTheDocument()
    expect(screen.queryByRole('button', {name: 'Share'})).not.toBeInTheDocument()
  })

  it('renders top-right badges for both desktop and mobile layouts', () => {
    renderWithIntl(
      <Hero
        badges={[]}
        title="Lliga del Vallès"
        topRightBadges={[{key: 'active', label: 'Active circuit', tone: 'green'}]}
      />
    )

    expect(screen.getAllByText('Active circuit')).toHaveLength(2)
  })

  it('adds a share menu that copies the provided shareUrl', async () => {
    const shareUrl = 'https://mtg-stats.vercel.app/leagues/25'

    renderWithIntl(
      <Hero
        badges={[]}
        shareTitle="Lliga del Vallès"
        shareUrl={shareUrl}
        title="Lliga del Vallès"
      />
    )

    const shareButton = screen.getByRole('button', {name: 'Share'})
    fireEvent.click(shareButton)
    expect(shareButton).toHaveAttribute('aria-expanded', 'true')

    const menu = screen.getByRole('menu', {name: 'Share'})
    expect(menu).toBeInTheDocument()
    expect(screen.getAllByRole('menuitem')).toHaveLength(4)

    fireEvent.click(screen.getByRole('menuitem', {name: 'Copy link'}))
    expect(writeText).toHaveBeenCalledWith(shareUrl)
    expect(await screen.findByText('Link copied')).toBeInTheDocument()
  })

  it('uses the browser location when no shareUrl is provided', async () => {
    navigationMocks.pathname = '/contact'

    renderWithIntl(
      <Hero badges={[]} shareTitle="Contact" title="Contact" />
    )

    fireEvent.click(screen.getByRole('button', {name: 'Share'}))
    fireEvent.click(screen.getByRole('menuitem', {name: 'Copy link'}))

    expect(writeText).toHaveBeenCalledWith('http://localhost:3000/')
    expect(await screen.findByText('Link copied')).toBeInTheDocument()
  })
})
