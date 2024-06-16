/// <reference types="vitest" />
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/setupTest.ts'],
    include: ["./**/*.test.tsx", "./**/*.test.ts"],
  },
  resolve: {
    alias: {
      features: '/src/features',
      widgets: '/src/widgets',
      pages: '/src/pages',
      shared: '/src/shared',
      entities: '/src/entities',
      app: '/src/app',
      assets: '/src/shared/assets'
    }
  },
})
