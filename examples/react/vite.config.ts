import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import maintly from '@maintly/vite-plugin';

export default defineConfig({
  plugins: [
    react(),
    maintly({
      environmentBanner: {
        enabled: true,
        showIn: ['development', 'staging'],
        position: 'top',
      },
      lastUpdated: {
        enabled: true,
        format: 'MMMM D, YYYY',
      },
    }),
  ],
});
