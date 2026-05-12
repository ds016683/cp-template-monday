import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { CLIENT_CONFIG } from './src/config/CLIENT_CONFIG';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: CLIENT_CONFIG.basePath,
});
