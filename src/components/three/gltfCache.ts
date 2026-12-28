import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

const sharedLoader = new GLTFLoader()
let crystalPromise: Promise<GLTF> | null = null

export function loadSimsCrystalGltf(): Promise<GLTF> {
  if (!crystalPromise) {
    crystalPromise = sharedLoader
      .loadAsync(`${import.meta.env.BASE_URL}models/sims_crystal.glb?v=3`)
      .catch((err) => {
        crystalPromise = null
        throw err
      })
  }
  return crystalPromise
}
