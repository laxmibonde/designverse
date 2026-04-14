/**
 * DragControls.js
 * Raycasting-based drag controls for Three.js furniture objects.
 */
import * as THREE from 'three'

export class FurnitureDragControls {
  constructor(objects, camera, domElement) {
    this.objects    = objects
    this.camera     = camera
    this.element    = domElement
    this._raycaster = new THREE.Raycaster()
    this._mouse     = new THREE.Vector2()
    this._selected  = null
    this._plane     = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
    this._offset    = new THREE.Vector3()

    this.onDragStart = null
    this.onDrag      = null
    this.onDragEnd   = null

    this._bind()
  }

  _bind() {
    this.element.addEventListener('mousedown', e => this._onDown(e))
    this.element.addEventListener('mousemove', e => this._onMove(e))
    this.element.addEventListener('mouseup',   ()  => this._onUp())
  }

  _toNDC(e) {
    const rect = this.element.getBoundingClientRect()
    this._mouse.set(
      ((e.clientX - rect.left)  / rect.width)  * 2 - 1,
      -((e.clientY - rect.top)  / rect.height) * 2 + 1,
    )
  }

  _onDown(e) {
    this._toNDC(e)
    this._raycaster.setFromCamera(this._mouse, this.camera)
    const hits = this._raycaster.intersectObjects(this.objects, true)
    if (!hits.length) return
    this._selected = hits[0].object.parent
    const intersection = new THREE.Vector3()
    this._raycaster.ray.intersectPlane(this._plane, intersection)
    this._offset.copy(intersection).sub(this._selected.position)
    this.onDragStart?.(this._selected)
  }

  _onMove(e) {
    if (!this._selected) return
    this._toNDC(e)
    this._raycaster.setFromCamera(this._mouse, this.camera)
    const intersection = new THREE.Vector3()
    if (this._raycaster.ray.intersectPlane(this._plane, intersection)) {
      const pos = intersection.sub(this._offset)
      this._selected.position.set(pos.x, 0, pos.z)
      this.onDrag?.(this._selected)
    }
  }

  _onUp() {
    if (this._selected) this.onDragEnd?.(this._selected)
    this._selected = null
  }

  dispose() {
    this.element.removeEventListener('mousedown', this._onDown)
    this.element.removeEventListener('mousemove', this._onMove)
    this.element.removeEventListener('mouseup',   this._onUp)
  }
}
