import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import headers from '../lib/security-headers.js'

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

  // Next.js puts a content hash in these names, so a cached copy never goes stale. Each file is
  // listed because a wildcard would also cache a 404 for a year. Cloudflare allows 100 rules;
  // any file past the limit is still served, but is revalidated on each visit.
  const hashed = readdirSync(join(assets, '_next/static'), { recursive: true, withFileTypes: true })
    .filter(file => file.isFile())
    .map(file => encodeURI(`/${relative(assets, join(file.parentPath, file.name)).split(sep).join('/')}`))

  // Files served without the Worker get the same headers here that it sets on pages.
  const rules = [
    ['/*', headers.securityHeaders().map(({ key, value }) => `${key}: ${value}`)],
    ['https://yba-preview-ac0906a.joinyba.org/*', ['X-Robots-Tag: noindex']],
    ...hashed.slice(0, 98).map(path => [path, ['Cache-Control: public, max-age=31536000, immutable']]),
  ]
  writeFileSync(join(assets, '_headers'), rules.map(([path, lines]) => `${path}\n${lines.map(line => `  ${line}\n`).join('')}`).join('\n'))
} finally {
  rmSync(workspace, { recursive: true, force: true })
}
