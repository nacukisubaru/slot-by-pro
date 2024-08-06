/// <reference types="vitest" />
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		tsconfigPaths(), 
		react(),
	],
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
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {

						if (id.includes('react-redux') || id.includes('redux')) {
							return 'redux-vendor'; // Чанк для Redux
						}
					
						if (id.includes('axios') || id.includes('date-fns') || id.includes('immer') || id.includes('numeralize-ru')) {
							return 'utils-vendor'; // Чанк для утилит
						}
						
						if (id.includes('use-mask-input') || id.includes('react-hook-form')) {
							return 'form-libs'; // Чанк для библиотек отвечающих за работу с формами
						}

						if (id.includes('styled-components') || id.includes('react-select')) {
							return 'styles-vendor'; // Чанк для стилей и UI-компонентов
						}

						if (id.includes('konva') || id.includes('react-day-picker')) {
							return 'specific-vendor'; // Чанк для специфичных библиотек
						}
						
						if (id.includes('react-intersection-observer')) {
							return 'intersection-observer'; // Чанк обсервер
						}

						if (id.includes('@testing-library') || id.includes('jest') || id.includes('vitest')) {
							return 'test-vendor'; // Чанк для тестовых зависимостей
						}

						return 'vendor';
					}

					if (id.includes('/src/features/')) {
						return 'features';
					}
					if (id.includes('/src/widgets/')) {
						if (id.includes('widgets/hallmapTables')) {
							return 'hallmap-tables'; // Чанк обсервер
						}

						return 'widgets';
					}
					if (id.includes('/src/pages/')) {
						return 'pages';
					}
					if (id.includes('/src/shared/')) {
						return 'shared';
					}
					if (id.includes('/src/entities/')) {
						return 'entities';
					}
					if (id.includes('/src/app/')) {
						return 'app';
					}
					if (id.includes('/src/shared/assets/')) {
						return 'assets';
					}

					// Все остальные модули в чанк по умолчанию
					return 'default';
				}
			}
		}
	}
})

