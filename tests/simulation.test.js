import { expect, it } from 'vitest'
import { createSimulation } from '../src/engine/simulation.js'
it('pauses and restarts the simulation', () => {
  const sim = createSimulation(), initial = sim.snapshot()
  sim.step(); expect(sim.snapshot()).toEqual(initial)
  sim.start(); for (let i = 0; i < 120; i++) sim.step()
  expect(sim.snapshot().fighters).not.toEqual(initial.fighters)
  sim.pause(); const paused = sim.snapshot(); sim.step(); expect(sim.snapshot()).toEqual(paused)
  sim.restart(); expect(sim.snapshot()).toEqual(initial); sim.destroy()
})
it('keeps fighters inside the arena', () => {
  const sim = createSimulation(); sim.start()
  for (let i = 0; i < 3600; i++) {
    sim.step()
    for (const b of sim.snapshot().fighters) { expect(b.x).toBeGreaterThan(0); expect(b.x).toBeLessThan(1080); expect(b.y).toBeGreaterThan(0); expect(b.y).toBeLessThan(1920) }
  }
  sim.destroy()
})
it('reverses the fighters when they collide', () => {
  const sim = createSimulation(); sim.start()
  let collided = false
  for (let i = 0; i < 100; i++) {
    sim.step()
    const [red, blue] = sim.snapshot().fighters
    if (red.vx < 0 && blue.vx > 0) { collided = true; break }
  }
  expect(collided).toBe(true)
  sim.destroy()
})
