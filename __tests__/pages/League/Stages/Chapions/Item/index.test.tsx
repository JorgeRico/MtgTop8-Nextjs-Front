import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueChampionItem from '@/components/Pages/League/Stages/Chapions/Item'
import {renderWithIntl} from '../../../../../test-utils'

describe('LeagueChampionItem', () => {
  it('renders the champion name and deck', () => {
    renderWithIntl(
      <LeagueChampionItem
        champion={{name: 'Ada Lovelace', deck: 'Tempo Thalia'}}
        isLoading={false}
      />
    )

    expect(screen.getByText('Champion')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Tempo Thalia')).toBeInTheDocument()
  })

  it('renders nothing when champion is undefined and not loading', () => {
    const {container} = renderWithIntl(<LeagueChampionItem champion={undefined} isLoading={false} />)
    expect(container).toBeEmptyDOMElement()
  })
})
