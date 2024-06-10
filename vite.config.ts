import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      features: '/src/features',
      widgets: '/src/widgets',
      pages: '/src/pages',
      shared: '/src/shared',
      entities: '/src/entities',
      app: '/src/app'
    }
  }
})
