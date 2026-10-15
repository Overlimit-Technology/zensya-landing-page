import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,   // abre el navegador solo al hacer npm run dev
    port: 5173,
    allowedHosts: true, // acepta cualquier dominio (ej: enlaces de ngrok)
  },
  build: {
    outDir: 'dist',
  },
  // Rutas relativas en el build: sirve si después subes la carpeta
  // dist/ a un subdirectorio (ej: tusitio.com/proyecto/)
  base: './',
});
