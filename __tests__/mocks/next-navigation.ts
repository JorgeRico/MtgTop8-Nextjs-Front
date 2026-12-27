import {vi} from 'vitest'

export const navigationMocks = {
  push: vi.fn(),
  replace: vi.fn(),
  params: {} as Record<string, string>,
  pathname: '/'
}

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: navigationMocks.push,
    replace: navigationMocks.replace,
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn()
  }),
  usePathname: () => navigationMocks.pathname,
  useParams: () => navigationMocks.params,
  useSearchParams: () => new URLSearchParams()
}))
