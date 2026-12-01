import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const PROVENANCE_BANNER =
  '/*! @license Apache-2.0 | Battery Recycling 3D | Copyright (c) 2026 Rutvik Patel | https://github.com/rutvikp259/battery-refinery-3d */';

function provenanceBannerPlugin() {
  return {
    name: 'provenance-banner',
    generateBundle(_, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.startsWith('assets/vendor-')) continue;
        if (chunk.type === 'chunk') {
          chunk.code = `${PROVENANCE_BANNER}\n${chunk.code}`;
        } else if (chunk.type === 'asset' && fileName.endsWith('.css') && typeof chunk.source === 'string') {
          chunk.source = `${PROVENANCE_BANNER}\n${chunk.source}`;
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), provenanceBannerPlugin()],
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 780,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-three',
              test: /[\\/]node_modules[\\/](three|three-mesh-bvh)[\\/]/,
              priority: 30,
            },
            {
              name: 'vendor-stdlib',
              test: /[\\/]node_modules[\\/](three-stdlib|troika-)[\\/]/,
              priority: 28,
            },
            {
              name: 'vendor-r3f',
              test: /[\\/]node_modules[\\/](@react-three|react-reconciler|scheduler|camera-controls|react-use-measure|suspend-react|its-fine|zustand|maath)[\\/]/,
              priority: 25,
            },
            {
              name: 'vendor-charts',
              test: /[\\/]node_modules[\\/](recharts|d3-|victory-vendor)[\\/]/,
              priority: 22,
            },
            {
              name: 'vendor-motion',
              test: /[\\/]node_modules[\\/](framer-motion|motion-)/,
              priority: 20,
            },
            {
              name: 'vendor-ui',
              test: /[\\/]node_modules[\\/](howler|lucide-react|lenis)[\\/]/,
              priority: 18,
            },
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
});
