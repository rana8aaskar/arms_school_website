import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
}

/* Serve and copy the school's existing images/ and assets/ folders as /images and /assets,
   so photos and the monogram stay in simple folders outside src/. */
function schoolAssets() {
  const serveFolder = (base, dir) => (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next()
    const urlPath = decodeURIComponent((req.url || '').split('?')[0])
    const rel = urlPath.replace(/^\/+/, '')
    const file = path.resolve(dir, rel)
    if (!file.startsWith(path.resolve(dir) + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next()
    res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  }

  return {
    name: 'school-assets',
    configureServer(server) {
      server.middlewares.use('/images', serveFolder('/images', path.join(root, 'images')))
      server.middlewares.use('/assets', serveFolder('/assets', path.join(root, 'assets')))
    },
    closeBundle() {
      for (const folder of ['images', 'assets', 'css', 'js']) {
        const from = path.join(root, folder)
        const to = path.join(root, 'dist', folder)
        if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true, force: true })
      }
      fs.copyFileSync(path.join(root, 'photos.html'), path.join(root, 'dist', 'photos.html'))
      fs.writeFileSync(path.join(root, 'dist', '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  plugins: [schoolAssets()],
  esbuild: { jsx: 'automatic' },
  build: { outDir: 'dist', assetsDir: 'assets-js' },
})
