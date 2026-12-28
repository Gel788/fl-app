import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

function leadApiPlugin(): Plugin {
  return {
    name: 'gadev-lead-api',
    configureServer(server) {
      server.middlewares.use('/api/lead', (req, res) => {
        const handler = require('../api/lead.js') as (
          req: typeof req,
          res: typeof res,
        ) => Promise<void>
        void handler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), leadApiPlugin()],
})
