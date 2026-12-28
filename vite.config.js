import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// viteSingleFile puts the scripts, styles and images inside dist/index.html,
// so the built presentation opens with a double-click and needs no server.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
})
