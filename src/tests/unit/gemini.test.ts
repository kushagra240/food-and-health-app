import { describe, it, expect, vi } from 'vitest'
import { analyzeFoodImageBase64 } from '@/lib/gemini'

// Mocking the whole module to avoid real API calls
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: vi.fn().mockImplementation(() => ({
      models: {
        generateContent: vi.fn().mockResolvedValue({
          text: JSON.stringify({
            food_name: 'Avocado Toast',
            calories: 350,
            protein_g: 12,
            carbs_g: 45,
            fat_g: 15,
            fiber_g: 8,
            confidence_score: 0.95,
            portion_estimate: '1 slice'
          })
        })
      }
    })),
    Type: {
        OBJECT: 'object',
        STRING: 'string',
        INTEGER: 'integer',
        NUMBER: 'number',
        ARRAY: 'array'
    }
  }
})

describe('Gemini Vision Client', () => {
  it('should parse and return structured JSON from image base64', async () => {
    const result = await analyzeFoodImageBase64('fake-base64', 'image/jpeg')
    
    expect(result.food_name).toBe('Avocado Toast')
    expect(result.calories).toBe(350)
    expect(result.protein_g).toBe(12)
    expect(result.confidence_score).toBeGreaterThan(0.9)
  })
})
