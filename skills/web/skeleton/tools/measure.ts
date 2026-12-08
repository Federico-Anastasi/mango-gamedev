// Measures one built web game: page weight on disk, time to ready, frame times, the graphics adapter, a picture.
// bun run measure.ts <dist folder> <label> [--query "clock=script"] [--runs 3] [--seconds 20] [--port 5511]
// GPU_LUID=<low part of a card's LUID> picks one of several graphics cards on Windows; without it Chromium takes the first.
// The game must set window.__ready = true and window.__readyAt = performance.now() after its first drawn frame,
// window.__backend = "webgpu" | "webgl2", and expose window.render_game_to_text().
import { chromium } from "playwright"
import { readdirSync, statSync, readFileSync, mkdirSync, appendFileSync } from "node:fs"
import { join, extname, resolve } from "node:path"

const argv = Bun.argv.slice(2)
const flag = (name: string, fallback: string) => {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 ? argv[i + 1] : fallback
}
const [distArg, label] = argv
if (!distArg || !label) throw new Error("usage: bun run measure.ts <dist folder> <label> [--query q] [--runs n] [--seconds s] [--port p]")
const dist = resolve(distArg)
const query = flag("query", "")
const runs = Number(flag("runs", "3"))
const seconds = Number(flag("seconds", "20"))
const port = Number(flag("port", "5511"))
const luid = process.env.GPU_LUID

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : [path]
  })
const weight = files(dist).reduce(
  (sum, path) => {
    const bytes = readFileSync(path)
    return { raw: sum.raw + bytes.length, gzip: sum.gzip + Bun.gzipSync(bytes).length }
  },
  { raw: 0, gzip: 0 },
)

const types: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary",
  ".json": "application/json",
  ".css": "text/css",
  ".png": "image/png",
  ".ktx2": "image/ktx2",
}
const server = Bun.serve({
  port,
  hostname: "127.0.0.1",
  fetch(request) {
    const path = decodeURIComponent(new URL(request.url).pathname)
    const file = join(dist, path.endsWith("/") ? `${path}index.html` : path)
    if (!file.startsWith(dist)) return new Response("no", { status: 403 })
    const exists = (() => {
      try {
        return statSync(file).isFile()
      } catch {
        return false
      }
    })()
    if (!exists) return new Response("not found", { status: 404 })
    return new Response(Bun.file(file), { headers: { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" } })
  },
})

const percentile = (sorted: number[], p: number) => sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))]
const out = resolve(import.meta.dir, "results")
mkdirSync(out, { recursive: true })

const results = []
for (let run = 1; run <= runs; run++) {
  const browser = await chromium.launch({
    headless: true,
    // The full Chromium: on Windows its headless shell lacks dxcompiler.dll, and WebGPU cannot create a device there.
    channel: "chromium",
    args: [
      "--enable-unsafe-webgpu",
      "--enable-features=WebGPU,Vulkan",
      ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []),
      "--ignore-gpu-blocklist",
      "--disable-gpu-vsync",
      "--disable-frame-rate-limit",
      ...(luid ? [`--use-adapter-luid=0,${Number(luid)}`] : []),
    ],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(String(e)))
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
    // A page error ends the wait at once: a load-time exception would otherwise look like a page that never gets ready.
    // Listening starts before the load, where such an exception happens.
    const failed = new Promise<never>((_, reject) => page.once("pageerror", (e) => reject(new Error(`page error: ${e}`))))
    failed.catch(() => {})
    await page.goto(`http://127.0.0.1:${port}/${query ? `?${query}` : ""}`)
    await Promise.race([
      page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready === true, null, { timeout: 180_000 }),
      failed,
    ])
    const readyMs = await page.evaluate(() => (window as unknown as { __readyAt: number }).__readyAt)
    await page.waitForTimeout(2000)
    const frames: number[] = await page.evaluate(
      (ms) =>
        new Promise<number[]>((done) => {
          const deltas: number[] = []
          let last = performance.now()
          const end = last + ms
          const tick = (now: number) => {
            deltas.push(now - last)
            last = now
            if (now < end) requestAnimationFrame(tick)
            else done(deltas)
          }
          requestAnimationFrame(tick)
        }),
      seconds * 1000,
    )
    const sorted = [...frames].sort((a, b) => a - b)
    const adapter = await page.evaluate(async () => {
      const gpu = (navigator as unknown as { gpu?: { requestAdapter(): Promise<{ info: { description: string; vendor: string; architecture: string } } | null> } }).gpu
      const a = await gpu?.requestAdapter()
      return a ? `${a.info.vendor} ${a.info.architecture} ${a.info.description}`.trim() : "no webgpu adapter"
    })
    const backend = await page.evaluate(() => (window as unknown as { __backend?: string }).__backend ?? "unknown")
    const state = await page.evaluate(() => {
      const f = (window as unknown as { render_game_to_text?: () => string }).render_game_to_text
      return f ? f() : "no render_game_to_text"
    })
    await page.screenshot({ path: join(out, `${label}-${run}.png`) })
    const result = {
      label,
      run,
      query,
      backend,
      adapter,
      readyMs: Math.round(readyMs),
      frames: frames.length,
      p50: +percentile(sorted, 50).toFixed(2),
      p99: +percentile(sorted, 99).toFixed(2),
      max: +sorted[sorted.length - 1].toFixed(2),
      bytesRaw: weight.raw,
      bytesGzip: weight.gzip,
      state: state.slice(0, 300),
      errors: errors.slice(0, 5),
    }
    appendFileSync(join(out, `${label}.jsonl`), `${JSON.stringify(result)}\n`)
    results.push(result)
    console.log(JSON.stringify(result))
  } finally {
    await browser.close()
  }
}
server.stop(true)

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]
const span = (xs: number[]) => `${Math.min(...xs)}-${Math.max(...xs)}`
console.log(
  `\n${label} ${query} | ${results[0].backend} | ${results[0].adapter}\n` +
    `weight ${(weight.raw / 1e6).toFixed(2)} MB raw, ${(weight.gzip / 1e6).toFixed(2)} MB gzip\n` +
    `ready ms   median ${median(results.map((r) => r.readyMs))} (runs ${span(results.map((r) => r.readyMs))})\n` +
    `frame p50  median ${median(results.map((r) => r.p50))} ms (runs ${span(results.map((r) => r.p50))})\n` +
    `frame p99  median ${median(results.map((r) => r.p99))} ms (runs ${span(results.map((r) => r.p99))})`,
)
