/** 2026-12-01, per Armelle: Multidimensional Playfulness size approx 50 × 70 (to be checked), acrylics and mixed media.
 * Before: dimensions empty, medium empty. Rollback: unset both. */
import { createClient } from '@sanity/client'
import { readFileSync } from 'fs'
const env = Object.fromEntries(readFileSync('.env.local','utf8').split('\n').filter(l=>l.includes('=')&&!l.startsWith('#')).map(l=>{const i=l.indexOf('=');return [l.slice(0,i).trim(),l.slice(i+1).trim()]}))
const c = createClient({ projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: env.NEXT_PUBLIC_SANITY_DATASET||'production', token: env.SANITY_API_TOKEN, apiVersion:'2024-01-01', useCdn:false })
const S='1y7ZVPKFp3J9IOAgPWvCg5', K='artworks[_key=="multidimensional-playfulness"]'
console.log('BEFORE', JSON.stringify(await c.fetch(`*[_id==$S][0].${K}[0]{dimensions,medium}`,{S})))
await c.patch(S).set({[`${K}.dimensions`]:'≈ 50 × 70 cm',[`${K}.medium`]:'Acrylics and mixed media on canvas'}).commit()
console.log('AFTER', JSON.stringify(await c.fetch(`*[_id==$S][0].${K}[0]{dimensions,medium}`,{S})))
