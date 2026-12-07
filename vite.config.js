import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)))
const DEPLOY_ENV_PATH = path.join(ROOT, 'deploy.env')

if (fs.existsSync(DEPLOY_ENV_PATH)) {
  process.loadEnvFile(DEPLOY_ENV_PATH)
}

function normalizeBase(base) {
  if (!base) return '/recipes/'
  const trimmed = base.trim()
  if (trimmed === '/') return '/'
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`
}

// https://vite.dev/config/
export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH),
  plugins: [react()],
})
