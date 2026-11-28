import Matter from 'matter-js'
const { Engine, Bodies, Body, Composite, Events } = Matter
export const STEP_MS = 1000 / 60
export function createWorld() {
  const engine = Engine.create({ gravity: { x: 0, y: 0 } })
  const wall = { isStatic: true, restitution: 1, friction: 0 }
  const walls = [Bodies.rectangle(540, -50, 1280, 100, wall), Bodies.rectangle(540, 1970, 1280, 100, wall), Bodies.rectangle(-50, 960, 100, 1920, wall), Bodies.rectangle(1130, 960, 100, 1920, wall)]
  const specs = [{ id: 'red', color: '#ff526a', x: 300, y: 600, vx: 6, vy: 9 }, { id: 'blue', color: '#54baff', x: 780, y: 1320, vx: -6, vy: -9 }]
  const balls = specs.map(s => {
    const body = Bodies.circle(s.x, s.y, 55, { restitution: 1, friction: 0, frictionAir: 0, inertia: Infinity })
    Body.setVelocity(body, { x: s.vx, y: s.vy })
    return { ...s, body }
  })
  Composite.add(engine.world, [...walls, ...balls.map(b => b.body)])
  let hits = 0
  Events.on(engine, 'collisionStart', event => {
    for (const pair of event.pairs) {
      if (balls.some(b => b.body === pair.bodyA) && balls.some(b => b.body === pair.bodyB)) hits++
    }
  })
  return {
    step: () => Engine.update(engine, STEP_MS),
    consumeHits: () => { const result = hits; hits = 0; return result },
    snapshot: () => balls.map(b => ({ id: b.id, color: b.color, radius: 55, x: b.body.position.x, y: b.body.position.y, vx: b.body.velocity.x, vy: b.body.velocity.y })),
    destroy: () => { Composite.clear(engine.world, false); Engine.clear(engine) },
  }
}
