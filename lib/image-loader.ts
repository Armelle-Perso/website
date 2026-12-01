// Custom next/image loader (1 Dec 2026). Vercel's free plan includes 300,000
// image-optimization cache reads a month and the site had used 75% (bots load a
// lot of painting images). Sanity's CDN resizes and converts images itself, so
// Sanity images go straight to it; only the site's own /images files still use
// Vercel's optimizer, as before.
type LoaderArgs = { src: string; width: number; quality?: number }

export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  if (src.startsWith('https://cdn.sanity.io/')) {
    const url = new URL(src)
    const p = url.searchParams
    const oldW = Number(p.get('w'))
    const oldH = Number(p.get('h'))
    // Keep any crop the page asked for: scale the height with the new width
    if (oldW && oldH) p.set('h', String(Math.round((oldH * width) / oldW)))
    else if (oldH && !oldW) p.delete('h')
    p.set('w', String(width))
    // Never below 85: at the same setting Sanity's encoder gives slightly smaller
    // files than Vercel's, so 85 keeps paintings at least as sharp as before
    // (tested 1 Dec 2026: Vercel q75 502 KB, Sanity q75 442 KB, q85 663 KB).
    p.set('q', String(Math.max(quality || 0, 85)))
    p.set('auto', 'format')
    if (!p.has('fit') && !p.has('h')) p.set('fit', 'max')
    return url.toString()
  }
  if (src.startsWith('/')) {
    return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality || 75}`
  }
  return src
}
