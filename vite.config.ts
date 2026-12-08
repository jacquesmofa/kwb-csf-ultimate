import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// Built into out/ (published to the "live" branch, which Hostinger serves).
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'out',
    sourcemap: false,
    assetsInlineLimit: 2048,
    rollupOptions: { output: { manualChunks: (id) => (id.includes('node_modules/react') || id.includes('node_modules/scheduler') ? 'react' : undefined) } },
  },
  ssr: { noExternal: ['react-router-dom', 'react-router'] },
  server: { port: 3000, host: '0.0.0.0' },
});
