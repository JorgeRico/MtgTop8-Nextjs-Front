import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import DeckPanel from '@/components/Pages/Tournament/Top8/DeckPanel'
import {playerFixture} from '../../../fixtures'
import {renderWithIntl} from '../../../test-utils'

const cards = [
  {id: 1, name: 'Brainstorm', num: 4, cardType: 'Instant', board: 'mainboard', imgUrl: ''}
]

describe('DeckPanel', () => {
  it('shows icon-only view buttons and a smaller deck name on mobile', () => {
    renderWithIntl(
      <DeckPanel
        cards={cards}
        error={false}
        isLoading={false}
        onClose={vi.fn()}
        onExport={vi.fn()}
        player={playerFixture}
      />
    )

    expect(screen.getByText('Tempo Thalia')).toHaveClass('text-xs', 'sm:text-base')

    const textButton = screen.getByRole('button', {name: 'Text'})
    const visualButton = screen.getByRole('button', {name: 'Visual'})
    expect(textButton.querySelector('svg')).toHaveClass('sm:hidden')
    expect(visualButton.querySelector('svg')).toHaveClass('sm:hidden')
    expect(textButton.querySelector('span')).toHaveClass('hidden', 'sm:inline')
    expect(visualButton.querySelector('span')).toHaveClass('hidden', 'sm:inline')
  })
})
