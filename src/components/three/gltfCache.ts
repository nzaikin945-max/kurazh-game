import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

const sharedLoader = new GLTFLoader()
let berryPromise: Promise<GLTF> | null = null
let boxPromise: Promise<GLTF> | null = null

export function loadBerryGltf(): Promise<GLTF> {
  if (!berryPromise) {
    berryPromise = sharedLoader
      .loadAsync(`${import.meta.env.BASE_URL}models/malinka_berry.glb`)
      .catch((err) => {
        berryPromise = null
        throw err
      })
  }
  return berryPromise
}

export function loadBoxGltf(): Promise<GLTF> {
  if (!boxPromise) {
    boxPromise = sharedLoader
      .loadAsync(`${import.meta.env.BASE_URL}models/malinka_box.glb`)
      .catch((err) => {
        boxPromise = null
        throw err
      })
  }
  return boxPromise
}
