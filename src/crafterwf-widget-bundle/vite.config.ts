/**
 * Builds the widget bundle `index.js` with the stylesheet `react-flow.css` and runs its tests.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { defineConfig } from 'vite-plus';

import { bundleDir, hostGlobalPlugins } from '../vite.config';

export default defineConfig(({ command }) => ({
  // Only the bundle talks to Studio, tests run against React and MUI from node_modules in development mode.
  ...(command === 'build' && {
    plugins: hostGlobalPlugins(),
    define: {
      // Not replaced by Vite in library mode, but read by React and the bundled libraries.
      'process.env.NODE_ENV': JSON.stringify('production')
    }
  }),
  build: {
    outDir: bundleDir,
    emptyOutDir: false,
    lib: {
      entry: 'src/index.tsx',
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'react-flow'
    },
    rolldownOptions: {
      // An external whose bindings went unused would stay as a bare import Studio cannot resolve, so drop it instead.
      treeshake: { moduleSideEffects: 'no-external' }
    }
  },
  test: {
    include: ['test/**/*.test.{ts,tsx}'],
    // Hooks and components are rendered with Testing Library, which needs a DOM.
    environment: 'jsdom',
    // A fixed zone with daylight saving time exposes missing conversions that a machine in UTC would hide.
    env: { TZ: 'Europe/Berlin' }
  }
}));
