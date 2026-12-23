import { bindings, defineConfig } from 'cf/config'

export default defineConfig(({ mode }) => {
  const preview = mode === 'preview'

  return {
    worker: {
      name: preview ? 'yba-website-preview' : 'yba-website',
      entrypoint: './cloudflare/worker.ts',
      compatibilityDate: '2026-12-01',
      compatibilityFlags: ['nodejs_compat'],
      workersDev: false,
      domains: preview ? ['yba-preview-ac0906a.joinyba.org'] : ['joinyba.org', 'www.joinyba.org'],
      previewUrls: false,
      assets: {
        htmlHandling: 'drop-trailing-slash',
        notFoundHandling: '404-page',
        runWorkerFirst: true,
      },
      env: { ASSETS: bindings.assets(), YBA_PREVIEW: bindings.text(preview ? '1' : '0') },
    },
  }
})
