// Minimal zero-dependency static server for previewing and testing the generated site.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve('.output/public')
const port = Number(process.env.PORT || 47817)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
}
const file = p => existsSync(p) && statSync(p).isFile()

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
  let target = join(root, path)
  if (!target.startsWith(root)) return res.writeHead(403).end()
  if (!file(target)) target = file(join(target, 'index.html')) ? join(target, 'index.html') : join(root, '200.html')
  const size = statSync(target).size
  const headers = { 'Content-Type': types[extname(target)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' }
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '')
  if (range) {
    const start = range[1] ? Number(range[1]) : size - Number(range[2])
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 })
    return createReadStream(target, { start, end }).pipe(res)
  }
  res.writeHead(200, { ...headers, 'Content-Length': size })
  createReadStream(target).pipe(res)
}).listen(port, () => console.log(`HOW demo preview: http://localhost:${port}`))
