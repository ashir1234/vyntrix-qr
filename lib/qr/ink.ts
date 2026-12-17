/** QR cameras need about 4:1 between a module and the background. */

function hexToRgb(hex: string): [number, number, number] | null {
  const h = hex.trim().replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(rgb: [number, number, number]) {
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
}

function contrast(a: [number, number, number], b: [number, number, number]) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function toHex(rgb: [number, number, number]) {
  return (
    "#" +
    rgb
      .map((c) => Math.round(Math.min(255, Math.max(0, c))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Keep the chosen hue, but push it until a camera can separate it from the background. */
export function scannableInk(color: string, background: string) {
  const fg = hexToRgb(color);
  const bg = hexToRgb(background);
  if (!fg || !bg || contrast(fg, bg) >= 4) return color;
  const toward: [number, number, number] = luminance(bg) > 0.5 ? [0, 0, 0] : [255, 255, 255];
  let best = fg;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 14; i++) {
    const t = (lo + hi) / 2;
    const mix: [number, number, number] = [
      fg[0] + (toward[0] - fg[0]) * t,
      fg[1] + (toward[1] - fg[1]) * t,
      fg[2] + (toward[2] - fg[2]) * t,
    ];
    if (contrast(mix, bg) >= 4) {
      best = mix;
      hi = t;
    } else {
      lo = t;
    }
  }
  return toHex(best);
}
