/**
 * 构建客户端 bundle：lib/client.js。
 *
 * DSH web 壳只认一种线格式：`window.__ModuleLoader__.load({ id, factory })`，
 * 平台模块（react 等）通过注入的 require 解析，其余全部内联。这里用 esbuild 的
 * cjs 输出 + banner/footer 拼出该格式，插件本身不引入运行时依赖。
 *
 * esbuild 是 devDependency，用本项目的 node_modules；也可用 ESBUILD_ROOT 指向
 * 别处装好的 esbuild 包目录。
 */
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync } from 'node:fs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const MANIFEST = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
const PLUGIN_ID = MANIFEST.name

/** 平台模块：由壳注入的 require 提供，不能内联。 */
const EXTERNALS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  'cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-web-react',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-schema-form',
  '@deepseek-ai/dsh-client-runtime/client',
]

/** 找 esbuild：先看 ESBUILD_ROOT，再看本项目的 node_modules。 */
function resolveEsbuild() {
  const candidates = [
    process.env.ESBUILD_ROOT,
    join(ROOT, 'node_modules', 'esbuild'),
  ].filter((value) => typeof value === 'string' && value !== '')
  for (const candidate of candidates) {
    const pkg = join(candidate, 'package.json')
    if (existsSync(pkg)) return pkg
  }
  throw new Error('找不到 esbuild：先 npm install，或设置 ESBUILD_ROOT 指向 esbuild 包目录')
}

const esbuildPkg = resolveEsbuild()
const require = createRequire(esbuildPkg)
const esbuild = require('esbuild')

const banner = [
  `window.__ModuleLoader__.load({ id: ${JSON.stringify(PLUGIN_ID)}, factory: (require) => {`,
  'var module = { exports: {} }; var exports = module.exports;',
].join('\n')
const footer = 'return module.exports; } });'

await esbuild.build({
  entryPoints: [join(ROOT, 'src/client/index.tsx')],
  outfile: join(ROOT, 'lib/client.js'),
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  external: EXTERNALS,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  jsx: 'automatic',
  banner: { js: banner },
  footer: { js: footer },
})

console.log('lib/client.js built')
