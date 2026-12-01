import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const entryPath = resolve(dist, 'index.html')
const entry = (await readFile(entryPath, 'utf8')).replaceAll('./assets/', '/assets/')
const postsSource = await readFile(resolve(root, 'src/posts.ts'), 'utf8')
const slugs = [...postsSource.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((match) => match[1])

await writeFile(resolve(dist, '404.html'), entry)

const routes = ['blog', ...slugs.map((slug) => `blog/${slug}`)]

for (const route of routes) {
  const routeEntry = resolve(dist, route, 'index.html')
  await mkdir(dirname(routeEntry), { recursive: true })
  await writeFile(routeEntry, entry)
}
