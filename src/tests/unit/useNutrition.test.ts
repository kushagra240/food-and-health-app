import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { useNutrition } from '@/hooks/useNutrition'

// Mocking fetch global
global.fetch = vi.fn()

describe('useNutrition Hook', () => {
  it('should fetch and provide today summary data', async () => {
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({
        summary: {
           calories: 800,
           protein_g: 20,
           carbs_g: 100,
           fat_g: 10,
           fiber_g: 10,
           logs: []
        },
        target: 2000
      })
    })

    const { result } = renderHook(() => useNutrition())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data.summary.calories).toBe(800)
    expect(result.current.data.target).toBe(2000)
  })
})
