/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_STORYBLOK_TOKEN: string;
  readonly VITE_STORYBLOK_VERSION?: 'published' | 'draft';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
