import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const svgPath = join(root, 'public/smoodie-icon.svg')
const outDir = join(root, 'public/icons')

const sizes = [
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
  { name: 'icon-maskable-512.png', size: 512, padding: 0.15 },
]

await mkdir(outDir, { recursive: true })

for (const { name, size, padding = 0 } of sizes) {
  const inner = Math.round(size * (1 - padding * 2))
  const offset = Math.round((size - inner) / 2)
  const png = await sharp(svgPath)
    .resize(inner, inner)
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 245, b: 247, alpha: 1 },
    },
  })
    .composite([{ input: png, top: offset, left: offset }])
    .png()
    .toFile(join(outDir, name))

  console.log(`Wrote ${name}`)
}
