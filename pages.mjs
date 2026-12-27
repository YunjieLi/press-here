import { copyFile, mkdir, readFile } from 'node:fs/promises'

const source = await readFile('src/pages/PressHere.tsx', 'utf8')
const games = source.split('const GAMES: GameDef[] = [')[1].split('\n]')[0]
const ids = Array.from(games.matchAll(/^    id: '([\w-]+)'/gm), match => match[1])
if (!ids.includes('intro')) throw new Error('Missing intro route')
for (const id of ids) {
  await mkdir(`dist/game/${id}`, { recursive: true })
  await copyFile('dist/index.html', `dist/game/${id}/index.html`)
}
await copyFile('dist/index.html', 'dist/404.html')
