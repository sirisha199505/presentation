// Turns a slide's two colours into a full landscape palette.
// Every colour is kept light or dark enough for the text on top to stay easy to read.
const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const mix = (from, to, amount) => {
  const b = parts(to)
  return '#' + parts(from).map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('')
}
const luminance = (hex) => {
  const [r, g, b] = parts(hex).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const lighter = (hex) => { while (luminance(hex) < 0.63) hex = mix(hex, '#ffffff', 0.06); return hex }
const darker = (hex) => { while (luminance(hex) > 0.05) hex = mix(hex, '#0b1120', 0.06); return hex }

export function palette([a, b], dark) {
  return dark
    ? {
        sky: ['#0c1222', mix('#0f1628', a, 0.3), mix('#1a1f38', b, 0.55)].map(darker),
        hills: [mix('#141b30', a, 0.38), mix('#10172a', a, 0.24), mix('#0b1120', a, 0.12)].map(darker),
      }
    : {
        sky: [mix('#ffffff', a, 0.32), mix('#ffffff', a, 0.17), mix('#ffffff', b, 0.42)].map(lighter),
        hills: [mix('#ffffff', b, 0.42), mix('#ffffff', a, 0.32), mix('#ffffff', a, 0.46)].map(lighter),
      }
}
