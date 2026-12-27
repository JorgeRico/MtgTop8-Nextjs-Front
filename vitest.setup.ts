process.env.NEXT_PUBLIC_API_URL ??= 'http://localhost:8000/'

import '@testing-library/jest-dom/vitest'
import {cleanup} from '@testing-library/react'
import {afterEach, vi} from 'vitest'
import {navigationMocks} from './__tests__/mocks/next-navigation'

// jsdom does not implement scrollIntoView, which form validation calls on invalid fields.
Element.prototype.scrollIntoView = vi.fn()

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  navigationMocks.push.mockClear()
  navigationMocks.replace.mockClear()
  navigationMocks.params = {}
  navigationMocks.pathname = '/'
})
