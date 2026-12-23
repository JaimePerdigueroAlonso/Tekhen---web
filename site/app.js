function startTekhen(route=location, portable=false,images={}){
const events=new AbortController()
let observer
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
all('[data-open]').forEach(btn=>btn.onclick=()=>document.getElementById(btn.dataset.open).showModal())
all('dialog').forEach(d=>{
 d.querySelector('[data-close]').onclick=()=>d.close()
 d.onclick=e=>{if(e.target.closest('a')||(e.target===d&&(e.clientX<d.offsetLeft||e.clientX>d.offsetLeft+d.offsetWidth)))d.close()}
})
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,'')
$('#search input').oninput=e=>{
 const items=all('.matches a')
 items.forEach(item=>item.hidden=!normalize(item.textContent+' '+item.dataset.key).replaceAll('gray','grey').includes(normalize(e.target.value).replaceAll('gray','grey')))
 $('#search p').hidden=items.some(item=>!item.hidden)
}
const slides=all('.slide')
if(slides.length){
 const hero=$('.hero')
 let idx=0
 let drag=null
 let dragged=false
 function position(offset){
   hero.classList.add('dragging')
   slides[idx].style.transform='translateX('+offset+'px)'
   const other=1-idx
   const edge=offset>0?-100:100
   slides[other].style.transform='translateX(calc('+edge+'% + '+offset+'px))'
 }
 function finish(offset,change){
   const keepFocus=slides[idx].contains(document.activeElement)
   if(change)idx=1-idx
   hero.classList.remove('dragging')
   const edge=(offset>0?1:-1)*(change?100:-100)
   slides.forEach((slide,i)=>{
     slide.inert=i!==idx
     slide.classList.toggle('active',i===idx)
     slide.style.transform=i===idx?'translateX(0)':'translateX('+edge+'%)'
   })
   if(change && keepFocus)slides[idx].focus({preventScroll:true})
   $('.progress span').textContent='0'+(idx+1)
   $('.progress i').style.setProperty('--pos',idx*100+'%')
 }
 hero.onkeydown=e=>{
   if(drag || !['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   const offset=e.key==='ArrowRight'?-1:1
   position(offset)
   void hero.offsetWidth
   finish(offset,true)
 }
 hero.ondragstart=e=>e.preventDefault()
 hero.onpointerdown=e=>{
   if(!e.isPrimary || e.button!==0)return
   dragged=false
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,offset:0}
   e.target.setPointerCapture(e.pointerId)
 }
 hero.onpointermove=e=>{
   if(e.pointerId!==drag?.id)return
   const dx=e.clientX-drag.x
   if(!dragged && Math.abs(dx)<Math.max(7,Math.abs(e.clientY-drag.y)))return
   dragged=true
   drag.offset=Math.max(-hero.clientWidth,Math.min(hero.clientWidth,dx))
   position(drag.offset)
 }
 // Keep a horizontal swipe from suppressing the next tap through native momentum scrolling.
 hero.addEventListener('touchmove',e=>{
   if(drag && dragged && e.touches.length===1 && e.cancelable)e.preventDefault()
 },{passive:false,signal:events.signal})
 hero.onpointerup=hero.onpointercancel=hero.onlostpointercapture=e=>{
   if(e.pointerId!==drag?.id)return
   const offset=drag.offset
   drag=null
   if(dragged)finish(offset,e.type==='pointerup' && Math.abs(offset)>=Math.min(55,hero.clientWidth*.1))
 }
 hero.addEventListener('click',e=>{
   if(dragged && e.detail){
     e.preventDefault()
     e.stopPropagation()
   }
 },true)
}
const rail=$('.rail')
if(rail){
 const progress=$('.rail-progress')
 function updateProgress(){
   const offset=rail.scrollLeft/rail.clientWidth
   progress.style.setProperty('--offset',100*offset+'%')
 }
 rail.addEventListener('scroll',updateProgress,{passive:true,signal:events.signal})
 window.addEventListener('resize',updateProgress,{signal:events.signal})
 updateProgress()

 // Touch and trackpad scrolling are native. Allow mouse dragging on narrow windows.
 let start=null
 let dragged=false
 rail.onpointerdown=e=>{
   dragged=false
   if(e.pointerType!=='mouse' || e.button!==0 || rail.scrollWidth<=rail.clientWidth)return
   start={x:e.clientX,left:rail.scrollLeft}
   e.target.setPointerCapture(e.pointerId)
 }
 rail.ondragstart=e=>{if(start)e.preventDefault()}
 rail.onpointermove=e=>{
   if(!start)return
   const distance=start.x-e.clientX
   if(!dragged && Math.abs(distance)<6)return
   dragged=true
   rail.classList.add('dragging')
   rail.scrollLeft=start.left+distance
 }
 rail.onlostpointercapture=rail.onpointercancel=()=>{
   start=null
   rail.classList.remove('dragging')
 }
 rail.onclick=e=>{
   if(dragged && e.detail)e.preventDefault()
 }
}
function setSize(link,mm){
 const url=portable?new URL(link.hash.slice(1),'https://preview.invalid'):new URL(link.href)
 url.searchParams.set('mm',mm)
 link.href=portable?'#'+url.pathname+url.search:url.href
}
function showFront(img,mm){
 const path=img.dataset['front'+mm]
 if(path)img.src=portable?images[path]:path
}
if($('.catalog')){
 const filters=all('[data-filter]')
 function filter(){
   const params=portable?new URL(location.hash.slice(1),'https://preview.invalid').searchParams:new URLSearchParams(location.search)
   const f=params.get('f')
   const key=filters.some(b=>b.dataset.filter===f)?f:'all'
   filters.forEach(btn=>btn.setAttribute('aria-pressed',String(key===btn.dataset.filter)))
   all('.card').forEach(c=>{
     const available=c.dataset.mm.split(' / ')
     c.hidden=key==='him'?!available.includes('40'):key==='her'?!available.includes('36'):!['all',c.dataset.series].includes(key)
     if(available.length===1)return
     const mm=key==='her'?'36':key==='him'?'40':c.dataset.default
     setSize(c.querySelector('a'),mm)
     showFront(c.querySelector('img'),mm)
   })
 }
 filters.forEach(b=>b.onclick=()=>{
   const query=b.dataset.filter==='all'?'':'?f='+b.dataset.filter
   if(portable){
     history.pushState(null,'','#/watches.html'+query)
     filter()
     return
   }
   history.pushState(null,'',location.pathname+query)
   filter()
 })
 if(!portable)window.addEventListener('popstate',filter,{signal:events.signal})
 filter()
}
if($('.gallery')){
 const stage=$('.stage')
 const thumbs=all('.thumbs button')
 function stepImage(n){
  const pos=thumbs.findIndex(b=>b.getAttribute('aria-pressed')==='true')
  thumbs[(pos+n+thumbs.length)%thumbs.length].click()
 }
 stage.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stepImage(e.key==='ArrowRight'?1:-1)}
 }
 let x,y
 stage.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 stage.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5)){e.preventDefault();stepImage(dx<0?1:-1)}
 }
 thumbs.forEach(button=>button.onclick=()=>{
  all('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  stage.querySelector('img').replaceWith(button.querySelector('img').cloneNode())
 })
 stage.onclick=()=>{
  $('#zoom div').replaceChildren(stage.querySelector('img').cloneNode())
  $('#zoom').showModal()
 }
 $('#zoom div').onclick=()=>$('#zoom').close()
 function updateVariants(mm){
  all('.choices a,.related [data-series="R831"]').forEach(item=>{
   const available=item.dataset.mm.split(' / ')
   item.hidden=!available.includes(mm)
   if(available.length>1)setSize(item.querySelector('a')||item,mm)
  })
  all('.related img[data-front36]').forEach(img=>showFront(img,mm))
 }
 const sizes=all('[data-size]')
 if(!sizes.length)updateVariants($('#size').dataset.default)
 if(sizes.length){
  function selectSize(mm){
   sizes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===mm)))
   $('[data-spec="Diameter"]').textContent=mm+' mm'
   const crystal=$('[data-spec="Crystal"]')
   if(crystal)crystal.textContent=mm==='36'?'Sapphire':'Sapphire with mineral date magnifier'
   all('.gallery img[data-front36]').forEach(img=>showFront(img,mm))
   updateVariants(mm)
   all('.info a[href*="contact.html"]').forEach(a=>setSize(a,mm))
  }
  const requested=new URLSearchParams(route.search).get('mm')
  selectSize(sizes.some(b=>b.dataset.size===requested)?requested:$('#size [aria-pressed="true"]').dataset.size)
  sizes.forEach(b=>b.onclick=()=>{
   selectSize(b.dataset.size)
   const url=new URL(portable?location.hash.slice(1):location.href,'https://preview.invalid')
   url.searchParams.set('mm',b.dataset.size)
   history.replaceState(null,'',portable?'#'+url.pathname+url.search:url.href)
  })
 }
}
if($('#inquiry')){
 const form=$('#inquiry'),select=form.elements.model,msg=form.elements.message
 const params=new URLSearchParams(route.search)
 const key=params.get('model')+'-'+params.get('mm')
 if(Array.from(select.options).some(o=>o.value===key))select.value=key
 const mail=$('.contact-grid .email').textContent
 let preset=''
 function updateMessage(){
  if(msg.value===preset){
   preset=select.value?'Hello, could you confirm availability and delivery time for the '+select.selectedOptions[0].text+'?':''
   msg.value=preset
  }
 }
 updateMessage()
 select.onchange=updateMessage
 form.onsubmit=e=>{
   e.preventDefault()
   const subject=select.value?'Enquiry about '+select.selectedOptions[0].text:'General enquiry'
   const body=msg.value.trim()+'\n\n'+form.elements.namedItem('name').value.trim()
   location.href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
 $('#copyMail').onclick=async()=>{
  try{await navigator.clipboard.writeText(mail);$('#status').textContent='Address copied'}
  catch{const r=document.createRange();r.selectNodeContents($('.contact-grid .email'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('#status').textContent='Address selected. Use Copy to save it.'}
 }
}

const tour=$('.assembly-tour')
if(tour){
 const steps=all('.chapters section')
 const photos=all('.part')
 const links=all('.parts nav a')
 const parts=$('.parts')
 let current=0
 function updateStep(){
   const stacked=window.matchMedia('(max-width:740px)').matches
   const middle=(window.innerHeight+(stacked?parts.offsetHeight:0))/2
   let next=0
   steps.forEach((step,i)=>{
     if(step.getBoundingClientRect().top<=middle)next=i
   })
   if(current===next)return
   photos[current].classList.remove('current')
   photos[current].setAttribute('aria-hidden','true')
   links[current].removeAttribute('aria-current')
   photos[next].classList.add('current')
   photos[next].setAttribute('aria-hidden','false')
   links[next].setAttribute('aria-current','step')
   current=next
 }
 window.addEventListener('scroll',updateStep,{passive:true,signal:events.signal})
 window.addEventListener('resize',updateStep,{signal:events.signal})
 updateStep()
 const film=$('.inside video')
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   observer=new IntersectionObserver(([entry])=>{
     if(entry.intersectionRatio>=.5){
       observer.disconnect()
       film.play().catch(()=>{})
     }
   },{threshold:.5})
   observer.observe(film)
 }
}
if($('.quick')&&'IntersectionObserver' in window){
 const quick=$('.quick')
 observer=new IntersectionObserver(([entry])=>{
   quick.classList.toggle('visible',entry.boundingClientRect.top>window.innerHeight-35)
 },{rootMargin:'0px 0px -35px 0px'})
 observer.observe($('.inquire'))
}

return ()=>{events.abort();observer?.disconnect()}
}
if(!document.documentElement.hasAttribute('data-portable'))startTekhen()
