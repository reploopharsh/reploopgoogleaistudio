import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

const rootDir = import.meta.dirname;

function resolveRnSvgWeb(source: string, importer?: string): string | null {
  if (source.endsWith('NativeSvgSoundModule')) {
    return '\0rn-svg-sound-stub';
  }
  if (source === 'react-native-svg') {
    return path.resolve(
      rootDir,
      'node_modules/react-native-svg/lib/module/ReactNativeSVG.web.js',
    );
  }
  if (
    importer &&
    importer.includes('react-native-svg') &&
    source.startsWith('.')
  ) {
    const cleanImporter = importer.split('?')[0];
    const candidate = path.resolve(path.dirname(cleanImporter), source);
    const webPath = candidate.endsWith('.js')
      ? candidate.replace(/\.js$/, '.web.js')
      : `${candidate}.web.js`;
    if (fs.existsSync(webPath)) {
      return webPath;
    }
  }
  return null;
}

function reactNativeSvgBuildPlugin(): Plugin {
  return {
    name: 'react-native-svg-web-build',
    apply: 'build',
    enforce: 'pre',
    resolveId(source, importer) {
      return resolveRnSvgWeb(source, importer);
    },
    load(id) {
      if (id === '\0rn-svg-sound-stub') {
        return 'export default { playTouchSound() {} };';
      }
      return null;
    },
  };
}

export default defineConfig(({ mode }) => {
  return {
    define: {
      global: 'globalThis',
      __DEV__: JSON.stringify(mode !== 'production'),
    },
    plugins: [
      reactNativeSvgBuildPlugin(),
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
        'react-native': 'react-native-web',
        '@react-native/assets-registry/registry': path.resolve(
          rootDir,
          'node_modules/react-native-web/dist/modules/AssetRegistry/index.js',
        ),
      },
      extensions: [
        '.web.tsx',
        '.web.ts',
        '.web.jsx',
        '.web.js',
        '.mjs',
        '.js',
        '.mts',
        '.ts',
        '.jsx',
        '.tsx',
        '.json',
      ],
    },
    optimizeDeps: {
      include: ['react-native-web', 'react-native-svg'],
      rolldownOptions: {
        plugins: [
          {
            name: 'react-native-svg-web-optimize-deps',
            resolveId(source, importer) {
              return resolveRnSvgWeb(source, importer);
            },
            load(id) {
              if (id === '\0rn-svg-sound-stub') {
                return 'export default { playTouchSound() {} };';
              }
              return null;
            },
          },
        ],
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
