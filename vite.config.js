import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        utama: resolve(__dirname, 'index.html'),
        beranda: resolve(__dirname, 'code/beranda/index-beranda.html'),
        level: resolve(__dirname, 'code/level/level.html'),
        animasiHtml1: resolve(__dirname, 'code/level/html-1/animasi-html-1.html'),
        praktikHtml1: resolve(__dirname, 'code/level/html-1/praktik-html-1.html'),
        animasiHtml2: resolve(__dirname, 'code/level/html-2/animasi-html-2.html'),
        praktikHtml2: resolve(__dirname, 'code/level/html-2/praktik-html-2.html'),
        animasiHtml3: resolve(__dirname, 'code/level/html-3/animasi-html-3.html'),
        praktikHtml3: resolve(__dirname, 'code/level/html-3/praktik-html-3.html'),
        animasiCss1: resolve(__dirname, 'code/level/css-1/animasi-css-1.html'),
        praktikCss1: resolve(__dirname, 'code/level/css-1/praktik-css-1.html')
      }
    }
  }
});
