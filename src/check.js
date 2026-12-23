import { models } from './models.js'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const files = readdirSync('dist').filter(f=>f.endsWith('.html'))
for(const file of files){
  const html=readFileSync('dist/'+file,'utf8')
  assert.doesNotMatch(html,/R831m[pvw]/i)
  assert.ok(html.includes('<html lang="en">'))
  assert.doesNotMatch(html,/data-save|favoritos|tekhen-favorites|aria-label="Cerrar"/)
  assert.doesNotMatch(html,/class="caption"/)
  for(const [,id,body] of html.matchAll(/<article class="card" data-id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)){
    const watch=models.find(m=>m.id===id)
    const sizes=String(watch.size).replace(' / ',' mm / ')+' mm'
    assert.equal(body.replace(/<[^>]+>/g,'').trim(),file==='watches.html'?id+sizes:'',file+' '+id)
    assert.match(body,/<img class="pack"[^>]+alt="Tekhen [^"]+"/)
  }
  const model=models.find(m=>file===m.id+'.html')
  if(model)assert.ok(html.includes('<div class="price">\u20ac'+model.price+'</div>'))
  else assert.doesNotMatch(html,/\u20ac/)
  assert.doesNotMatch(html.match(/<div class="matches">[\s\S]*?<\/dialog>/)?.[0]||'',/\u20ac/)
  assert.equal((html.match(/<h1(?:\s[^>]*)?>/g)||[]).length,1,file+' necesita un único h1')
  for(const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(url.startsWith('mailto:') || url==='https://www.instagram.com/tekhenparis/')continue
    if(url.startsWith('#'))assert.ok(html.includes('id="'+url.slice(1)+'"'),file+' → '+url)
    else assert.ok(existsSync('dist/'+url.split('?')[0]),file+' → '+url)
  }
  assert.ok(!html.includes('�'),file+': comprobar UTF-8')
}
const contact=readFileSync('dist/contact.html','utf8')
for(const m of models){
  assert.ok(files.includes(m.id+'.html'))
  const product=readFileSync('dist/'+m.id+'.html','utf8')
  if(m.id==='R831P'){
    assert.doesNotMatch(product,/data-size=/)
    assert.match(product,/Case size <strong>36 mm<\/strong>/)
    assert.doesNotMatch(contact,/R831P-40/)
  }else if(m.series==='R831'){
    assert.deepEqual([...product.matchAll(/data-size="(\d+)"/g)].map(x=>x[1]),['36','40'])
    for(const [,path] of product.matchAll(/data-front\d+="([^"]+)"/g))assert.ok(existsSync('dist/'+path))
  }
  const back=m.series==='E616'?'e':m.id==='R831j'?'j':'r'
  assert.ok(product.includes('src="media/reverso-'+back+'.webp"'),m.id+' reverso')
  const finish=m.series==='R831'?'Silver':'Gold'
  assert.ok(product.includes('<dt>Seconds hand</dt><dd>'+finish+'</dd>'),m.id+' segundero')
  if(product.includes('class="macro"'))assert.ok(product.includes(finish.toLowerCase()+' seconds hand'),m.id+' descripción de la esfera')
  assert.ok(product.includes('<dt>Hour and minute hands</dt><dd>Silver</dd>'),m.id+' agujas')
  for(const mm of String(m.size).split(' / '))assert.ok(contact.includes('value="'+m.id+'-'+mm+'"'))
}
console.log(files.length+' páginas verificadas. Enlaces locales, recursos y variantes correctos.')
