import { describe, expect, it } from 'vitest'
import { PROJECT_NAME, SIMULATION_VIEWPORT } from '../src/engine/config.js'

describe('engine configuration', () => {
  it('defines a portrait simulation viewport', () => {
    expect(PROJECT_NAME).toBe('BALL FIGHTAS')
    expect(SIMULATION_VIEWPORT.height).toBeGreaterThan(SIMULATION_VIEWPORT.width)
  })
})
