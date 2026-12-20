import { defineConfig } from 'astro/config';

// TODO: set `site` to the live domain (e.g. 'https://www.example.com') so canonical URLs
// and social-share images can be absolute.
export default defineConfig({
  build: { format: 'directory' },
  compressHTML: true,
  // Dev only: the project lives in OneDrive, which can swallow file-change events,
  // so the preview sometimes kept old styles. Polling makes it pick up every edit.
  vite: { server: { watch: { usePolling: true, interval: 300 } } },
});
