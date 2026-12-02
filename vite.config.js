import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' membuat hasil build memakai path relatif,
// sehingga bisa di-deploy di subdomain maupun subfolder website pribadi.
export default defineConfig({
  plugins: [react()],
  base: './',
})
