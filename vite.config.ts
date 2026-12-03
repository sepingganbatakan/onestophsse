import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const basePath = env.VITE_BASE_PATH || process.env.VITE_BASE_PATH || '/onestophsse/';

  return {
    plugins: [react()],
    base: basePath,
    server: {
      port: 5173,
      host: true,
    },
  };
});
