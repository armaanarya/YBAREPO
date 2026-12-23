import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const outputRoot = join(root, '.cloudflare')
mkdirSync(outputRoot, { recursive: true })
const workspace = mkdtempSync(join(outputRoot, 'next-export-'))

try {
  // Copy only the Next application. Server routes run in the Worker and are
  // intentionally excluded from the exported site and the asset upload.
  const serverRoutes = [join(root, 'app/api'), join(root, 'app/register')]
  for (const entry of [
    'app', 'components', 'lib', 'public', 'styles', 'ANIMATION STORAGE', 'next.config.js',
    'package.json', 'postcss.config.js', 'tailwind.config.ts', 'tsconfig.json',
  ]) {
    cpSync(join(root, entry), join(workspace, entry), {
      recursive: true,
      filter: source => !serverRoutes.includes(source),
    })
  }

  symlinkSync(join(root, 'node_modules'), join(workspace, 'node_modules'), 'junction')
  execFileSync(process.execPath, [join(root, 'node_modules/next/dist/bin/next'), 'build', '--webpack'], {
    cwd: workspace,
    env: { ...process.env, YBA_STATIC_EXPORT: '1' },
    stdio: 'inherit',
  })

  const assets = join(outputRoot, 'next-assets')
  rmSync(assets, { recursive: true, force: true })
  renameSync(join(workspace, 'out'), assets)
} finally {
  rmSync(workspace, { recursive: true, force: true })
}
