import './style.css'
import { createSimulation } from './engine/simulation.js'
import { STEP_MS } from './physics/world.js'
import { render } from './renderer/canvasRenderer.js'

const app = document.querySelector('#app')
app.innerHTML = '<header><p class="eyebrow">AUTOMATED 2D SIMULATION</p><h1>BALL FIGHTAS</h1><p id="status" role="status"></p></header><div class="health" aria-label="Fighter health"><div>RED <span id="red-health">100</span><progress id="red-bar" max="100" value="100"></progress></div><div>BLUE <span id="blue-health">100</span><progress id="blue-bar" max="100" value="100"></progress></div></div><canvas width="1080" height="1920" aria-label="Arena with two ball fighters"></canvas><div class="controls"><button id="toggle" type="button">Start</button><button id="restart" type="button">Restart</button></div>'
const canvas = app.querySelector('canvas'), toggle = app.querySelector('#toggle'), status = app.querySelector('#status')
const simulation = createSimulation()
let previous = null, accumulator = 0
function updateControls() {
  const { running, winner, fighters } = simulation.snapshot()
  toggle.textContent = running ? 'Pause' : 'Start'
  toggle.disabled = Boolean(winner)
  status.textContent = winner ? (winner === 'draw' ? 'DRAW' : winner.toUpperCase() + ' WINS') : running ? 'SIMULATION RUNNING' : 'SIMULATION PAUSED'
  for (const fighter of fighters) {
    app.querySelector('#' + fighter.id + '-health').textContent = fighter.health
    app.querySelector('#' + fighter.id + '-bar').value = fighter.health
  }
}
toggle.addEventListener('click', () => {
  if (simulation.snapshot().running) simulation.pause(); else simulation.start()
  previous = null; accumulator = 0; updateControls()
})
app.querySelector('#restart').addEventListener('click', () => { simulation.restart(); previous = null; accumulator = 0; updateControls() })
function frame(now) {
  if (previous !== null && simulation.snapshot().running) {
    accumulator += Math.min(now - previous, 100)
    while (accumulator >= STEP_MS) { simulation.step(); accumulator -= STEP_MS }
  }
  previous = now; render(canvas, simulation.snapshot()); updateControls(); requestAnimationFrame(frame)
}
updateControls(); requestAnimationFrame(frame)
