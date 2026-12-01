/**
 * One-off, 2026-12-01, per Armelle: Multidimensional Playfulness (2020) on the
 * site, AVAILABLE, first in Diffraction (decided 28 Oct 2026). Photo:
 * CREA\TOILES\2020\Multidimensional_Playfulness_2020_modified-by-claude.jpg
 * (colour-adjusted copy she approved). Size and medium unknown: left empty.
 * Rollback: remove artworks[_key=="multidimensional-playfulness"] from series 1y7ZVPKFp3J9IOAgPWvCg5.
 */
import { createClient } from '@sanity/client'
import { readFileSync, createReadStream } from 'fs'
const env = Object.fromEntries(readFileSync('.env.local','utf8').split('\n').filter(l=>l.includes('=')&&!l.startsWith('#')).map(l=>{const i=l.indexOf('=');return [l.slice(0,i).trim(),l.slice(i+1).trim()]}))
const c = createClient({ projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: env.NEXT_PUBLIC_SANITY_DATASET||'production', token: env.SANITY_API_TOKEN, apiVersion:'2024-01-01', useCdn:false })
const S='1y7ZVPKFp3J9IOAgPWvCg5'
const before = await c.fetch(`*[_id==$S][0].artworks[].slug.current`,{S})
console.log('BEFORE', before.join(', '))
if (before.includes('multidimensional-playfulness')) throw new Error('already there')
const f='C:/Users/DELL/OneDrive/Documents/CREA/TOILES/2020/Multidimensional_Playfulness_2020_modified-by-claude.jpg'
const asset = await c.assets.upload('image', createReadStream(f), { filename: 'multidimensional-playfulness-2020-armelle-boussidan.jpg' })
await c.patch(S).insert('before','artworks[0]',[{ _key:'multidimensional-playfulness', _type:'object', title:'Multidimensional Playfulness', slug:{_type:'slug',current:'multidimensional-playfulness'}, year:2020, available:true, image:{_type:'image',asset:{_type:'reference',_ref:asset._id}} }]).commit()
console.log('AFTER', (await c.fetch(`*[_id==$S][0].artworks[].slug.current`,{S})).join(', '))
