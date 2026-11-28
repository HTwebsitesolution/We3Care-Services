function lin(c) {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function L(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}
function ratio(a, b) {
  const x = L(a);
  const y = L(b);
  return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2);
}
const bg = ["#faf7f0", "#d4e1d4", "#d8a32d", "#c4922a"];
const fg = ["#d8a32d", "#23322b", "#0c561f", "#7a5410", "#6e4b0c", "#8a6214", "#5c430e", "#faf7f0"];
for (const f of fg) console.log(f, bg.map((b) => `${b} ${ratio(f, b)}`).join(" | "));
