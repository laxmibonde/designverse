/**
 * SceneManager.js
 * Initialises a Three.js scene, camera, renderer and resize handling.
 * Import and use this if you switch to full WebGL rendering in the future.
 */
import * as THREE from 'three'

export class SceneManager {
  constructor(canvas) {
    this.canvas   = canvas
    this.scene    = new THREE.Scene()
    this.camera   = null
    this.renderer = null
    this._animId  = null
  }

  init() {
    const { width, height } = this.canvas.getBoundingClientRect()

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000)
    this.camera.position.set(400, 600, 800)
    this.camera.lookAt(0, 0, 0)

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    this.scene.add(ambient)

    const sun = new THREE.DirectionalLight(0xffffff, 1.0)
    sun.position.set(300, 600, 400)
    sun.castShadow = true
    this.scene.add(sun)

    // Resize
    this._resizeObserver = new ResizeObserver(() => this._onResize())
    this._resizeObserver.observe(this.canvas)

    return this
  }

  _onResize() {
    const { width, height } = this.canvas.getBoundingClientRect()
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  startLoop(updateFn) {
    const loop = () => {
      this._animId = requestAnimationFrame(loop)
      updateFn?.()
      this.renderer.render(this.scene, this.camera)
    }
    loop()
  }

  stopLoop() {
    if (this._animId) cancelAnimationFrame(this._animId)
    this._resizeObserver?.disconnect()
  }

  dispose() {
    this.stopLoop()
    this.renderer.dispose()
    this.scene.clear()
  }
}
