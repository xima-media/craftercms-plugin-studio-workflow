/**
 * Builds the plugin's two Studio bundles and configures Vitest.
 *
 * Each bundle is a separate run selected by the mode: `widget-bundle` builds the widget bundle `index.js` together
 * with `react-flow.css`, `preview-link` builds the preview link page `app.js`. One run with two entries would move
 * shared code into a third chunk that Studio never loads. Both runs write straight into the bundle folder Studio
 * serves the plugin from.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { readFileSync } from 'node:fs';
import { esmExternalRequirePlugin, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

const bundleDir = '../authoring/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf';

const bundleTargets: Record<string, { entry: string; fileName: string; emptyOutDir: boolean; plugins: Plugin[] }> = {
  'widget-bundle': {
    entry: 'crafterwf-widget-bundle/index.tsx',
    fileName: 'index.js',
    // Only the first run may empty the bundle folder, the second one adds its file to it.
    emptyOutDir: true,
    plugins: [reactFlowStylesheet()]
  },
  'preview-link': {
    entry: 'crafterwf-preview-link/index.tsx',
    fileName: 'app.js',
    emptyOutDir: false,
    plugins: []
  }
};

export default defineConfig(({ command, mode }) => {
  const target = bundleTargets[mode];
  if (command === 'build' && !target) {
    throw new Error(`Unknown bundle mode "${mode}", expected one of: ${Object.keys(bundleTargets).join(', ')}`);
  }

  return {
    // Only the bundles talk to Studio, tests run against React and MUI from node_modules in development mode.
    plugins: target
      ? [esmExternalRequirePlugin({ external: hostModules }), importsAsHostGlobals(), ...target.plugins]
      : [],
    define: target && {
      // Not replaced by Vite in library mode, but read by React and the bundled libraries.
      'process.env.NODE_ENV': JSON.stringify('production')
    },
    build: target && {
      outDir: bundleDir,
      emptyOutDir: target.emptyOutDir,
      lib: {
        entry: target.entry,
        formats: ['es'],
        fileName: () => target.fileName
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
      // A zone with daylight saving time exposes missing conversions that the container's UTC would hide.
      env: { TZ: 'Europe/Berlin' }
    }
  };
});

/**
 * Adds the stylesheet of React Flow to the bundle folder as `react-flow.css`, where the flow editor loads it from.
 *
 * @returns the Vite plugin emitting the stylesheet as an asset.
 */
function reactFlowStylesheet(): Plugin {
  return {
    name: 'react-flow-stylesheet',
    generateBundle() {
      const source = readFileSync('node_modules/@xyflow/react/dist/style.css');
      this.emitFile({ type: 'asset', fileName: 'react-flow.css', source });
    }
  };
}

/* ==================================================================================================
 *
 *  HOST GLOBALS: resolving imports against the Crafter namespace
 *
 *  Everything below only exists to bind the plugin's imports to what the host already ships. Studio
 *  loads plugin bundles as raw ES modules, without a module loader and without an import map. React,
 *  MUI and the Studio components must therefore be left out of the bundle and reached through their
 *  runtime globals under `craftercms.*` instead, otherwise a second React would end up in the page.
 *
 *  Two plugins work together: Vite's `esmExternalRequirePlugin` keeps the host modules out of the
 *  bundle, so the bundler leaves their import statements in place, and turns `require` calls of
 *  bundled CommonJS packages into imports as well. `importsAsHostGlobals` then rewrites those
 *  statements into accesses on the globals. To bind another host module, extend the two
 *  tables `hostGlobals` and `hostGlobalPatterns`, nothing else.
 *
 *  Only touch this if you know what you are doing. A wrong global does not fail the build, it fails
 *  at runtime in the browser, with the plugin silently not rendering.
 *
 * ================================================================================================== */

const hostGlobals: Record<string, string> = {
  react: 'craftercms.libs.React',
  'react/jsx-runtime': 'craftercms.libs.reactJsxRuntime',
  'react-dom': 'craftercms.libs.ReactDOM',
  'react-dom/client': 'craftercms.libs.ReactDOMClient',
  'react-intl': 'craftercms.libs.ReactIntl',
  'react-redux': 'craftercms.libs.ReactRedux',
  rxjs: 'craftercms.libs.rxjs',
  'rxjs/operators': 'craftercms.libs.rxjs',
  '@reduxjs/toolkit': 'craftercms.libs.ReduxToolkit',
  '@emotion/css/create-instance': 'craftercms.libs.createEmotion',
  '@mui/material': 'craftercms.libs.MaterialUI',
  '@mui/material/utils': 'craftercms.libs.MaterialUI',
  // useTheme, styled and ThemeProvider are re-exported on the MaterialUI top level global, so the
  // generic `@mui/material/<name>` rule below would point at a namespace that does not exist.
  '@mui/material/styles': 'craftercms.libs.MaterialUI',
  '@craftercms/studio-ui': 'craftercms.components',
  '@craftercms/studio-ui/components': 'craftercms.components'
};

const hostGlobalPatterns: Array<[RegExp, (match: RegExpExecArray) => string]> = [
  [
    /^@craftercms\/studio-ui\/(components|icons|utils|services)\/(.+)$/,
    (m) => `craftercms.${m[1]}.${m[2].split('/').pop()}`
  ],
  [/^@mui\/material\/(.+)$/, (m) => `craftercms.libs.MaterialUI.${m[1]}`],
  [/^@mui\/icons-material\/(.+(Rounded|Outlined))$/, (m) => `craftercms.utils.constants.components.get('${m[0]}')`]
];

// Tolerates the missing whitespace of minified output, e.g. `import{a as b}from"m"`.
const IMPORT_STATEMENT = /import\s*([\w$*\s{},]*?)\s*from\s*(['"])([^'"]+)\2;?/g;

// Owned by `esmExternalRequirePlugin`, a top-level `external` would keep it from converting `require` calls.
const hostModules = [...Object.keys(hostGlobals), ...hostGlobalPatterns.map(([pattern]) => pattern)];

/**
 * Looks up the global a host module is reached through, exact names before patterns.
 *
 * @param moduleId the module specifier as written in the import.
 * @returns the global expression, or `undefined` if the module is not provided by the host.
 */
function hostGlobalFor(moduleId: string): string | undefined {
  if (moduleId in hostGlobals) return hostGlobals[moduleId];
  for (const [pattern, toGlobal] of hostGlobalPatterns) {
    const match = pattern.exec(moduleId);
    if (match) return toGlobal(match);
  }
  return undefined;
}

/**
 * Rewrites the remaining import statements of host modules into constants on their globals, with the logic of
 * `rollup-plugin-replace-imports-with-vars`; statements of other modules stay as they are.
 *
 * @returns the Vite plugin rewriting the rendered chunk.
 */
function importsAsHostGlobals(): Plugin {
  return {
    name: 'imports-as-host-globals',
    renderChunk(code) {
      return code.replace(IMPORT_STATEMENT, (statement, imports, _quote, moduleId) => {
        const global = hostGlobalFor(moduleId);
        if (global === undefined) return statement;

        const namespace = imports.match(/\*\s*as\s+([\w$]+)/)?.[1];
        const named = imports.match(/\{[^}]*\}/)?.[0];
        const defaultName = imports.replace(/\{[^}]*\}|\*\s*as\s+[\w$]+|[,\s]/g, '');
        // Studio's globals mix plain objects and transpiled modules carrying their export under `default`.
        const hasDefault = `Object.prototype.hasOwnProperty.call(${global}, 'default')`;

        return [
          namespace && `const ${namespace} = ${global};`,
          named && `const ${named.replace(/([\w$]+)\s+as\s+([\w$]+)/g, '$1: $2')} = ${global};`,
          defaultName && `const ${defaultName} = ${global} && ${hasDefault} ? ${global}.default : ${global};`
        ]
          .filter(Boolean)
          .join('\n');
      });
    }
  };
}
