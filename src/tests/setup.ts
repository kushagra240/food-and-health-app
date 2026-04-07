import '@testing-library/jest-dom'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// Runs a cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup()
})

// Mock Clerk user context for components
vi.mock('@clerk/nextjs', () => ({
  useUser: () => ({
    user: { id: 'test_user', firstName: 'Kushagra' },
    isLoaded: true,
  }),
}))

// Mock Supabase browser client
vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
  }),
}))
