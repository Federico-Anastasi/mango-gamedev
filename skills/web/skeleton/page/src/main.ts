import { Engine } from "@babylonjs/core/Engines/engine"
import { WebGPUEngine } from "@babylonjs/core/Engines/webgpuEngine"
import { Scene } from "@babylonjs/core/scene"
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera"
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight"
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight"
import { Color3, Color4 } from "@babylonjs/core/Maths/math.color"
import { Vector3 } from "@babylonjs/core/Maths/math.vector"
import { Mesh } from "@babylonjs/core/Meshes/mesh"
import "@babylonjs/core/Meshes/thinInstanceMesh"
import { CreateGround } from "@babylonjs/core/Meshes/Builders/groundBuilder"
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial"
import "@babylonjs/core/Materials/PBR/pbrMaterial"
import { ImportMeshAsync } from "@babylonjs/core/Loading/sceneLoader"
import "@babylonjs/loaders/glTF/glTFFileLoader"
import "@babylonjs/loaders/glTF/2.0/glTFLoader"
import design from "../../design/block/block.json"
import init, { Game } from "./wasm/game_wasm.js"

declare global {
  interface Window {
    __ready?: boolean
    __readyAt?: number
    __backend?: "webgpu" | "webgl2"
    render_game_to_text: () => string
    advanceTime: (ms: number) => void
  }
}

const params = new URLSearchParams(location.search)
const canvas = document.getElementById("game") as HTMLCanvasElement

const createEngine = async (): Promise<{ engine: Engine | WebGPUEngine; backend: "webgpu" | "webgl2" }> => {
  if (await WebGPUEngine.IsSupportedAsync) {
    const engine = new WebGPUEngine(canvas, { antialias: true, adaptToDeviceRatio: false })
    await engine.initAsync()
    return { engine, backend: "webgpu" }
  }
  const engine = new Engine(canvas, true, { adaptToDeviceRatio: false })
  if (engine.webGLVersion < 2) throw new Error("WebGL2 is required")
  return { engine, backend: "webgl2" }
}

const [{ engine, backend }, wasm] = await Promise.all([createEngine(), init()])
const game = new Game(design.turns_per_second)

const scene = new Scene(engine)
// glTF's own frame (x right, y up, z towards the front): the loader then mirrors nothing, and merged meshes keep their faces
// the right way out.
scene.useRightHandedSystem = true
scene.clearColor = new Color4(0.11, 0.12, 0.14, 1)

const camera = new FreeCamera("camera", new Vector3(0, 3, 5), scene)
camera.minZ = 0.1
camera.setTarget(new Vector3(0, 0.5, 0))
new HemisphericLight("ambient", new Vector3(0, 1, 0), scene).intensity = 0.6
new DirectionalLight("sun", new Vector3(-0.45, -1, -0.35).normalize(), scene).intensity = 1.2

const ground = CreateGround("ground", { width: design.floor, height: design.floor }, scene)
const floor = new StandardMaterial("floor", scene)
floor.diffuseColor = new Color3(0.28, 0.3, 0.33)
floor.specularColor = Color3.Black()
ground.material = floor

// The glTF loader gives one mesh per material under a root: merge them into one mesh, ready to be instanced.
const imported = await ImportMeshAsync("./block.glb", scene)
const parts = imported.meshes.filter((m): m is Mesh => m instanceof Mesh && m.getTotalVertices() > 0)
const block = Mesh.MergeMeshes(parts, true, false, undefined, false, true)
if (!block) throw new Error("block.glb has no mesh")
block.alwaysSelectAsActiveMesh = true

// The matrix lives in wasm memory and Babylon reads it through a view, made again when the memory grows.
let memory: ArrayBufferLike | undefined
const sync = () => {
  if (wasm.memory.buffer !== memory) {
    memory = wasm.memory.buffer
    block.thinInstanceSetBuffer("matrix", new Float32Array(memory, game.matrix_ptr(), 16), 16, false)
  }
  block.thinInstanceBufferUpdated("matrix")
}

window.__backend = backend
window.render_game_to_text = () =>
  JSON.stringify({ t: Number(game.time().toFixed(4)), angle: Number(game.angle().toFixed(4)), backend })
// Once a script advances the clock, real time no longer moves the game. `?clock=script` starts the page that way.
let scripted = params.get("clock") === "script"
window.advanceTime = (ms) => {
  scripted = true
  game.advance(ms)
  sync()
}

window.addEventListener("resize", () => engine.resize())
sync()
await scene.whenReadyAsync()

let last = performance.now()
engine.runRenderLoop(() => {
  const now = performance.now()
  game.frame(scripted ? 0 : now - last)
  last = now
  sync()
  scene.render()
})
scene.onAfterRenderObservable.addOnce(() => {
  window.__ready = true
  window.__readyAt = performance.now()
})
