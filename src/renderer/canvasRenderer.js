export function render(canvas, state) {
  const c = canvas.getContext('2d')
  c.fillStyle = '#090e1b'; c.fillRect(0, 0, 1080, 1920)
  c.strokeStyle = '#1b2940'; c.lineWidth = 2
  for (let x = 0; x <= 1080; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1920); c.stroke() }
  for (let y = 0; y <= 1920; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(1080, y); c.stroke() }
  c.strokeStyle = '#506580'; c.lineWidth = 12; c.strokeRect(6, 6, 1068, 1908)
  for (const b of state.fighters) { c.beginPath(); c.arc(b.x, b.y, b.radius, 0, Math.PI * 2); c.fillStyle = b.color; c.shadowColor = b.color; c.shadowBlur = 36; c.fill(); c.shadowBlur = 0 }
}
