interface ImportMetaEnv {
  /** Set by Vercel at build time: "production", "preview" or "development". Missing elsewhere. */
  readonly VITE_VERCEL_ENV?: 'production' | 'preview' | 'development'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
