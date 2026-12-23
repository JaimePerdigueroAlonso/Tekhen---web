import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,sep,extname} from 'node:path'
import {spawnSync} from 'node:child_process'
import {networkInterfaces} from 'node:os'
const root=resolve('dist')
const lan=process.argv.includes('--lan')
const preview=process.argv.includes('--preview')
function build(){
  if(!preview && spawnSync(process.execPath,['src/build.js'],{stdio:'inherit'}).status!==0) throw Error('Error al compilar')
}
build()
const mime={'.mp4':'video/mp4','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml'}
const server=createServer(async(req,res)=>{
  try {
    let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    if(path.endsWith('/'))path+='index.html'
    let file=resolve(root,'.'+path)
    if(!file.startsWith(root+sep)||!mime[extname(file)]) throw Error()
    if(file.endsWith('.html')&&!preview)build()
    const bytes=await readFile(file)
    res.writeHead(200,{'Content-Type':mime[extname(file)],'Cache-Control':'no-cache'})
    res.end(bytes)
  } catch {res.writeHead(404);res.end('404')}
})
server.listen(Number(process.env.PORT||5173),lan?'0.0.0.0':'127.0.0.1',()=>{
  console.log('Tekhen Paris · http://127.0.0.1:'+server.address().port)
  if(lan)for(const iface of Object.values(networkInterfaces()).flat())if(!iface.internal&&iface.family==='IPv4')console.log('http://'+iface.address+':'+server.address().port)
})
