import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'
import pages from 'vite-plugin-pages'
import svgr from 'vite-plugin-svgr'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    react(),
    UnoCSS(),
    svgr(),
    pages({
      extensions: ['tsx'],
      exclude: ['**/components/**/*.*', '**/assets/**/*.*', '**/blocks/**/*.*', '**/hooks/**/*.*', '**/_*.*'],
      routeStyle: 'next',
      importMode: 'async',
      dirs: 'src/pages',
      resolver: 'react'
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  server: {
    proxy: {
      '^/(api)': 'http://localhost:8080'
    }
  }
})
