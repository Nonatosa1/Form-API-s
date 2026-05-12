// Aquí estamos registrando el plugin de React (para que entienda JSX)
// y el plugin de Tailwind (para que procese sus clases utilitarias).

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
