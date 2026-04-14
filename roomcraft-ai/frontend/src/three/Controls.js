/**
 * Controls.js
 * Orbit controls wrapper for Three.js scene navigation.
 */
export class OrbitController {
  constructor(camera, domElement) {
    this.camera     = camera
    this.element    = domElement
    this.target     = { x: 0, y: 0, z: 0 }
    this._dragging  = false
    this._lastMouse = { x: 0, y: 0 }
    this._phi       = Math.PI / 4
    this._theta     = Math.PI / 4
    this._radius    = 800

    this._bind()
  }

  _bind() {
    this.element.addEventListener('mousedown', e => { this._dragging = true; this._lastMouse = { x: e.clientX, y: e.clientY } })
    this.element.addEventListener('mouseup',   () => { this._dragging = false })
    this.element.addEventListener('mousemove', e => { if (this._dragging) this._onDrag(e) })
    this.element.addEventListener('wheel',     e => { this._radius = Math.max(200, Math.min(2000, this._radius + e.deltaY)) })
  }

  _onDrag(e) {
    const dx = e.clientX - this._lastMouse.x
    const dy = e.clientY - this._lastMouse.y
    this._theta -= dx * 0.005
    this._phi    = Math.max(0.1, Math.min(Math.PI / 2 - 0.05, this._phi - dy * 0.005))
    this._lastMouse = { x: e.clientX, y: e.clientY }
    this._updateCamera()
  }

  _updateCamera() {
    const { _radius: r, _phi: phi, _theta: theta, target: t } = this
    this.camera.position.set(
      t.x + r * Math.sin(phi) * Math.sin(theta),
      t.y + r * Math.cos(phi),
      t.z + r * Math.sin(phi) * Math.cos(theta),
    )
    this.camera.lookAt(t.x, t.y, t.z)
  }
}
