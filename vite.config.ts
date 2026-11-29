import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function copyDirSync(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function copyStaticDataPlugin() {
  return {
    name: 'copy-static-data-and-assets',
    closeBundle() {
      copyDirSync(path.resolve(__dirname, 'data'), path.resolve(__dirname, 'dist/data'));
      copyDirSync(path.resolve(__dirname, 'assets'), path.resolve(__dirname, 'dist/assets'));
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), copyStaticDataPlugin()],
  server: {
    port: 8080,
    strictPort: false
  }
});
