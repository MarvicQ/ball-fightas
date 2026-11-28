import { createWorld } from '../physics/world.js'
export function createSimulation() {
  let world = createWorld(), running = false, health = { red: 100, blue: 100 }, winner = null
  return {
    start: () => { if (!winner) running = true },
    pause: () => { running = false },
    restart: () => { world.destroy(); world = createWorld(); running = false; health = { red: 100, blue: 100 }; winner = null },
    step: () => {
      if (!running) return
      world.step()
      const hits = world.consumeHits()
      if (hits) {
        health.red = Math.max(0, health.red - 8 * hits)
        health.blue = Math.max(0, health.blue - 10 * hits)
        if (!health.red || !health.blue) {
          winner = health.red === health.blue ? 'draw' : health.red > health.blue ? 'red' : 'blue'
          running = false
        }
      }
    },
    snapshot: () => ({ running, winner, fighters: world.snapshot().map(fighter => ({ ...fighter, health: health[fighter.id] })) }),
    destroy: () => { running = false; world.destroy() },
  }
}
