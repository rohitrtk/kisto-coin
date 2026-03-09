import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), tsconfigPaths()],
  define: {
    __API_URL__: JSON.stringify('http://localhost:5174/api/v1'),
    __K_TO_T_RATIO__: 100_000,
  },
});
