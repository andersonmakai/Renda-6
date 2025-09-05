import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite para React + Vercel
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Porta padrão do Vite
    open: true, // Abre automaticamente no browser ao rodar localmente
  },
  build: {
    outDir: 'dist', // Pasta de build
    sourcemap: false, // Desativa mapas para reduzir tamanho do build
    chunkSizeWarningLimit: 1600, // Aumenta limite de aviso para apps grandes
  },
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
})
