import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'

// Custom dev middleware to serve the root /files directory during `npm run dev`
// without needing a symlink inside public/ (which bloats dist/ during build)
function serveRootFilesPlugin() {
  return {
    name: 'serve-root-files-dev',
    configureServer(server) {
      server.middlewares.use('/files', (req, res, next) => {
        try {
          const rawUrl = req.url.split('?')[0]
          const decodedUrl = decodeURIComponent(rawUrl)
          const filePath = path.join(process.cwd(), 'files', decodedUrl)

          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase()
            const mimeTypes = {
              '.pdf': 'application/pdf',
              '.json': 'application/json',
              '.mp3': 'audio/mpeg',
              '.mp4': 'video/mp4',
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.webp': 'image/webp',
              '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            }
            if (mimeTypes[ext]) {
              res.setHeader('Content-Type', mimeTypes[ext])
            }
            res.setHeader('Access-Control-Allow-Origin', '*')
            fs.createReadStream(filePath).pipe(res)
            return
          }
        } catch {
          // ignore & pass to next middleware
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveRootFilesPlugin()],
  base: '/',
})
