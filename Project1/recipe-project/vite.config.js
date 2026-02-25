import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
//import react from '@vitejs/plugin-react'
//import { reactRouter } from '@react-router/dev/vite';

export default defineConfig({
  plugins: [tailwindcss()],
})
