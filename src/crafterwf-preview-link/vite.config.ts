/**
 * Builds the preview link page `app.js`.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { defineConfig } from 'vite-plus';

import { bundleDir, hostGlobalPlugins } from '../vite.config';

export default defineConfig({
  plugins: hostGlobalPlugins(),
  define: {
    // Not replaced by Vite in library mode, but read by React and the bundled libraries.
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    outDir: bundleDir,
    emptyOutDir: false,
    lib: {
      entry: 'src/index.tsx',
      formats: ['es'],
      fileName: () => 'app.js'
    },
    rolldownOptions: {
      // An external whose bindings went unused would stay as a bare import Studio cannot resolve, so drop it instead.
      treeshake: { moduleSideEffects: 'no-external' }
    }
  }
});
