// Génère le QR code qui renvoie vers le portfolio : version à imprimer sur le CV
// (print/) et copie SVG affichée dans le bloc contact (public/images/).
// Usage : npm run qr
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'

const url = 'https://arnaud-bourgoin.vercel.app'
const out = fileURLToPath(new URL('../print/', import.meta.url))
const site = fileURLToPath(new URL('../public/images/', import.meta.url))
mkdirSync(out, { recursive: true })

// Bordeaux du site sur blanc : contraste suffisant pour tous les lecteurs.
const options = {
  errorCorrectionLevel: 'M',
  margin: 2,
  color: { dark: '#8C1D2F', light: '#FFFFFF' },
}

const svg = await QRCode.toString(url, { ...options, type: 'svg' })
writeFileSync(`${out}qr-portfolio.svg`, svg)
writeFileSync(`${site}qr-portfolio.svg`, svg)
await QRCode.toFile(`${out}qr-portfolio.png`, url, { ...options, width: 1024 })
console.log(`QR code vers ${url} généré dans print/ (SVG + PNG 1024 px) et public/images/`)
