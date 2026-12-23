// Produce a single offline HTML document. Keep the public multi-page build unchanged.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { extname } from 'node:path'
import assert from 'node:assert/strict'
import { Script } from 'node:vm'
const read = path => readFileSync('dist/'+path,'utf8')
function data(file){
  const type={'.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4'}[extname(file)]
  assert(type,file)
  return 'data:'+type+';base64,'+readFileSync('dist/'+file).toString('base64')
}
const images={}, pages={}
for(const file of readdirSync('dist').filter(f=>f.endsWith('.html'))){
  const html=read(file)
  const [,kind,content]=html.match(/<body class="([^"]+)">([\s\S]*)<\/body>/)
  for(const [,path] of content.matchAll(/data-front\d+=["]([^"]+)["]/g))images[path]??=data(path)
  const body=content.replace(/ (srcset|sizes)="[^"]*"/g,'')
    .replace(/ src="([^"]+)"/g,(_,path)=>{
      images[path]??=data(path)
      return ` data-picture="${path}"`
    })
    .replace(/href="([\w-]+\.html[^"]*)"/g,'href="#/$1"')
  pages[file]={kind,body,title:html.match(/<title>(.*?)<\/title>/)[1]}
}
const homeAssets=new Set()
// The home page is fully styled even in a viewer with scripting disabled.
const home=pages['index.html'].body.replace(/data-picture="([^"]+)"/g,(attr,path)=>{
  homeAssets.add(path)
  return attr+' src="'+images[path]+'"'
})
for(const {body} of Object.values(pages)){
  for(const [,file] of body.matchAll(/href="#\/([\w-]+\.html)/g))assert(Object.hasOwn(pages,file),file)
}
for(const key of homeAssets)delete images[key]
const styles=read('style.css').replace(/url\((media\/[\w-]+\.woff2)\)/g,(_,file)=>'url('+data(file)+')')
const head=read('index.html').split('<body')[0].replace('<html lang="en">','<html lang="en" data-portable>')
  .replace('href="marca.svg"','href="'+data('marca.svg')+'"')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+styles+'</style>')
  .replace('<script defer src="app.js"></script>','')
function navigateOffline(pages,images){
  const view=document.getElementById('view')
  for(const img of view.querySelectorAll('img[data-picture]'))images[img.dataset.picture]=img.src
  let cleanup
  function render(){
    const route=new URL(location.hash.slice(1)||'/index.html','https://preview.invalid')
    const name=route.pathname.slice(1)
    const page=Object.hasOwn(pages,name)?pages[name]:pages['index.html']
    cleanup?.()
    if(cleanup||page!==pages['index.html']){
      view.innerHTML=page.body
      for(const media of view.querySelectorAll('[data-picture]'))media.src=images[media.dataset.picture]
    }
    document.body.className=page.kind
    document.title=page.title
    cleanup=startTekhen(route,true,images)
    window.scrollTo({top:0,behavior:'instant'})
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a')
    if(!a||!a.hash||a.hash.startsWith('#/'))return
    const target=document.getElementById(a.hash.slice(1))
    if(target){event.preventDefault();target.scrollIntoView()}
  })
  window.addEventListener('hashchange',render)
  render()
}
const json=value=>JSON.stringify(value).replaceAll('<','\\u003c')
const code=read('app.js')+'\n;('+navigateOffline.toString()+')('+json(pages)+','+json(images)+')'
new Script(code)
const output=head+'<body class="home"><div id="view" style="display:contents">'+home+'</div><script>'+code+'</script></body></html>'
assert(!/\b(?:src|href)="(?:media\/|productos\/|style\.css|app\.js)/.test(output))
mkdirSync('.preview',{recursive:true})
writeFileSync('.preview/Tekhen-Paris-EN.html',output)
console.log(Object.keys(pages).length,'pages,',homeAssets.size+Object.keys(images).length,'images,',Buffer.byteLength(output),'bytes')
