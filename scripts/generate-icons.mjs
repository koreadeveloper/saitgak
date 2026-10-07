import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const SRC = new URL('./icon.svg', import.meta.url).pathname
const OUT = new URL('../public/icons/', import.meta.url).pathname

await mkdir(OUT, { recursive: true })

const icons = [
  { name: 'pwa-192.png', size: 192 },
  { name: 'pwa-512.png', size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'favicon-64.png', size: 64 },
]

for (const { name, size } of icons) {
  await sharp(SRC, { density: 384 })
    .resize(size, size)
    .png()
    .toFile(`${OUT}${name}`)
}

// Maskable: 전체 배경 + safe zone(중앙 80%) 안에 로고
const logo = await sharp(SRC, { density: 384 })
  .resize(410, 410)
  .png()
  .toBuffer()

await sharp({
  create: { width: 512, height: 512, channels: 4, background: '#4f46e5' },
})
  .composite([{ input: logo, gravity: 'center' }])
  .flatten({ background: '#4f46e5' })
  .png()
  .toFile(`${OUT}pwa-maskable-512.png`)

console.log('icons generated in public/icons/')
