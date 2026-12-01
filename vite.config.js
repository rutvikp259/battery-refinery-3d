import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
