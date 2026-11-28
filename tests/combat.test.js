import { expect, it } from 'vitest'
import { createSimulation } from '../src/engine/simulation.js'

it('damages fighters on impact, ends the round, and resets health', () => {
  const sim = createSimulation()
  sim.start()
  let firstHit = null
  for (let i = 0; i < 100000 && !sim.snapshot().winner; i++) {
    sim.step()
    const state = sim.snapshot()
    if (!firstHit && state.fighters[0].health < 100) firstHit = state.fighters.map(f => f.health)
  }
  expect(firstHit).toEqual([92, 90])
  const ended = sim.snapshot()
  expect(ended.winner).toBe('red')
  expect(ended.running).toBe(false)
  sim.start(); sim.step()
  expect(sim.snapshot()).toEqual(ended)
  sim.restart()
  expect(sim.snapshot().winner).toBeNull()
  expect(sim.snapshot().fighters.map(f => f.health)).toEqual([100, 100])
  sim.destroy()
})
