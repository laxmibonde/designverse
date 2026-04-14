/**
 * Lighting.js
 * Lighting presets for Three.js scenes.
 */
import * as THREE from 'three'

export const PRESETS = {
  daylight: {
    ambient:     { color: 0xffeedd, intensity: 0.7 },
    directional: { color: 0xffffff, intensity: 1.2, position: [400, 700, 300] },
    fill:        { color: 0xaaccff, intensity: 0.3, position: [-400, 200, -300] },
  },
  evening: {
    ambient:     { color: 0xffd0a0, intensity: 0.5 },
    directional: { color: 0xff9966, intensity: 0.8, position: [-200, 300, 400] },
    fill:        { color: 0x6688aa, intensity: 0.2, position: [300, 100, -200] },
  },
  studio: {
    ambient:     { color: 0xffffff, intensity: 0.9 },
    directional: { color: 0xffffff, intensity: 0.6, position: [0, 800, 0] },
    fill:        { color: 0xffffff, intensity: 0.4, position: [400, 200, 400] },
  },
}

export function applyLightingPreset(scene, presetName = 'daylight') {
  // Remove existing lights
  scene.children.filter(c => c.isLight).forEach(l => scene.remove(l))

  const preset = PRESETS[presetName] || PRESETS.daylight

  const ambient = new THREE.AmbientLight(preset.ambient.color, preset.ambient.intensity)
  scene.add(ambient)

  const dir = new THREE.DirectionalLight(preset.directional.color, preset.directional.intensity)
  dir.position.set(...preset.directional.position)
  dir.castShadow = true
  dir.shadow.mapSize.set(2048, 2048)
  scene.add(dir)

  const fill = new THREE.DirectionalLight(preset.fill.color, preset.fill.intensity)
  fill.position.set(...preset.fill.position)
  scene.add(fill)
}
