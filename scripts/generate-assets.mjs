// Génère le favicon, l'icône Apple et l'image Open Graph (1200×630).
// Le texte est converti en tracés avec les vraies polices (Bricolage Grotesque, Inter)
// pour un rendu identique quelle que soit la machine.
// Usage : npm run assets
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const font = (pkg, file) =>
  opentype.parse(readFileSync(`${root}node_modules/@fontsource/${pkg}/files/${file}`).buffer)

const bricolage = font('bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff')
const inter = font('inter', 'inter-latin-500-normal.woff')

const ink = '#1F1416'
const soft = '#5A4649'
const wine = '#8C1D2F'

/** Tracé SVG d'un texte, à partir de sa ligne de base. */
const text = (f, str, x, y, size, fill) =>
  `<path fill="${fill}" d="${f.getPath(str, x, y, size).toPathData(2)}"/>`
const width = (f, str, size) => f.getAdvanceWidth(str, size)

// --- Favicon : « A. » en Bricolage, point bordeaux, sur carré arrondi clair ---
function favicon(size) {
  const fontSize = size * 0.72
  const w = width(bricolage, 'A.', fontSize)
  const x = (size - w) / 2
  const y = size * 0.75
  const wA = width(bricolage, 'A', fontSize)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#F6F1F1"/>
${text(bricolage, 'A', x, y, fontSize, ink)}
${text(bricolage, '.', x + wA, y, fontSize, wine)}
</svg>`
}

writeFileSync(`${root}public/favicon.svg`, favicon(64))
await sharp(Buffer.from(favicon(180))).png().toFile(`${root}public/apple-touch-icon.png`)
await sharp(Buffer.from(favicon(512))).png().toFile(`${root}public/icon-512.png`)

// --- Image Open Graph ---
const photo = await sharp(`${root}public/images/photo-arnaud-840.webp`).resize(420, 420).png().toBuffer()
const W = 1200
const H = 630
const tx = 88
const nameW = width(bricolage, 'Bourgoin', 92)

const og = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#F6F1F1"/>
<circle cx="1010" cy="120" r="260" fill="#EEDFE1"/>
<defs><clipPath id="c"><circle cx="910" cy="315" r="210"/></clipPath></defs>
<circle cx="910" cy="315" r="218" fill="#FFFCFC" stroke="#E9D7DA" stroke-width="2"/>
<image x="700" y="105" width="420" height="420" clip-path="url(#c)" xlink:href="data:image/png;base64,${photo.toString('base64')}"/>
<rect x="${tx}" y="112" width="${width(inter, 'Développeur Web · Nancy', 24) + 40}" height="46" rx="23" fill="#EEDFE1"/>
${text(inter, 'Développeur Web · Nancy', tx + 20, 143, 24, wine)}
${text(bricolage, 'Arnaud', tx, 262, 92, ink)}
${text(bricolage, 'Bourgoin', tx, 352, 92, ink)}
${text(bricolage, '.', tx + nameW, 352, 92, wine)}
${text(inter, 'Développeur web full-stack', tx, 426, 34, soft)}
${text(inter, 'Laravel · React · TypeScript · PHP', tx, 476, 28, soft)}
<rect x="${tx}" y="516" width="64" height="6" rx="3" fill="${wine}"/>
</svg>`

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(`${root}public/og.png`)
console.log('favicon.svg, apple-touch-icon.png, icon-512.png et og.png générés dans public/')
