/**
 * Furniture.js
 * Builds Three.js mesh groups for furniture items.
 * Used when upgrading from SVG-iso to full WebGL rendering.
 */
import * as THREE from 'three'

export function buildFurnitureMesh(item) {
  const { w, d, h, color } = item
  const group = new THREE.Group()

  const geometry = new THREE.BoxGeometry(w, h, d)
  const material = new THREE.MeshLambertMaterial({
    color: new THREE.Color(color || '#6b7280'),
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow    = true
  mesh.receiveShadow = true
  mesh.position.set(w / 2, h / 2, d / 2)

  group.add(mesh)

  // Thin black outline (wireframe)
  const edges = new THREE.EdgesGeometry(geometry)
  const line  = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.15 }))
  line.position.copy(mesh.position)
  group.add(line)

  // Position group in room
  group.position.set(item.x, 0, item.y)
  group.rotation.y = -(item.rotation * Math.PI) / 180

  group.userData = { uid: item.uid }
  return group
}
