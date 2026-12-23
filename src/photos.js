import {models} from './models.js'
import {writeFile,mkdir} from 'node:fs/promises'
await mkdir('site/productos',{recursive:true})
for (const m of models){
  try{
    const r=await fetch(m.original,{signal:AbortSignal.timeout(12000),headers:{Accept:'image/png'}})
    const b=Buffer.from(await r.arrayBuffer())
    if(!r.ok||!b.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))throw Error('No se recibió un PNG')
    await writeFile('site/productos/'+m.id+'.png',b)
    console.log(m.id,'guardada')
  }catch(e){console.error(m.id,e.cause?.code||e.message);process.exitCode=1}
}
