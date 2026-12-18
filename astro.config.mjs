import { defineConfig } from 'astro/config';

// TODO: set `site` to the live domain (e.g. 'https://www.example.com') so canonical URLs
// and social-share images can be absolute.
export default defineConfig({
  build: { format: 'directory' },
  compressHTML: true,
});
