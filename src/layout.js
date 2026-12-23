import {models,email} from './models.js'
import {existsSync} from 'node:fs'
const paths={
 chevron:'M9 5l7 7-7 7',
 menu:'M1 7h22M1 16h22',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 6 6',
 instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.7-5.7h.01',
 arrow:'M2 12h20m-7-7 7 7-7 7',
 back:'M22 12H2m7 7-7-7 7-7',
 close:'M4 4 20 20M4 20 20 4',
 down:'M12 2v20M4 14l8 8 8-8',
 plus:'M12 4v16M4 12h16',
 mail:'M2 4h20v16H2ZM2 5l10 8L22 5',
 zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 6 6M7 10.5h7m-3.5-3.5v7'
}
export const icon=k=>`<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
export const logo=`<a class="brand" href="index.html" aria-label="Tekhen Paris home">TEKHEN<span>PARIS</span></a>`
export const pic=(id,alt='',fast=false)=>`<img src="media/${id}.webp" ${existsSync('site/media/'+id+'-sm.webp')?'srcset="media/'+id+'-sm.webp 800w, media/'+id+'.webp 1700w" sizes="100vw"':''} ${fast?'fetchpriority="high"':'loading="lazy"'} alt="${alt}">`
export const link=(url,txt,cls='line')=>`<a href="${url}" class="${cls}">${txt} ${icon(cls==='line'?'chevron':'arrow')}</a>`
export const local=m=>existsSync('site/productos/'+m.id+'.png')
const front=(m,mm)=>'media/'+m.id+'-'+mm+'-preview.webp'
export const productImg=(m,fast=false)=>`<img class="pack" ${m.sizedPhotos?`data-front36="${front(m,36)}" data-front40="${front(m,40)}"`:''} src="${m.sizedPhotos?front(m,m.defaultSize):local(m)?'productos/'+m.id+'.png':'media/'+m.id+'-preview.webp'}" alt="Tekhen ${m.id}, ${m.color.toLowerCase()} dial" ${fast?'fetchpriority="high"':'loading="lazy"'}>`
export const card=(m,{catalog=false}={})=>`<article class="card" data-id="${m.id}" data-mm="${m.size}" data-default="${m.defaultSize}" data-series="${m.series}">
<a href="${m.id}.html"><div class="paper">${productImg(m)}</div>${catalog?`<div class="watch-label">${m.id}<span>${String(m.size).split(" / ").map(mm=>mm+" mm").join(" / ")}</span></div>`:""}</a></article>`
const header=`<a href="#main" class="skip">Skip to content</a><header>
<div class="tools"><button data-open="menu" aria-label="Menu">${icon('menu')}</button><a class="desktop" href="watches.html">Watches</a><a class="desktop" href="workshop.html">Workshop</a></div>
${logo}
<div class="tools"><a class="desktop" href="story.html">Our story</a><a class="desktop" href="contact.html">Contact</a><button aria-label="Search" data-open="search">${icon('search')}</button></div></header>`
const nav=`<nav><a href="watches.html">All watches</a><a href="watches.html?f=him">For him</a><a href="watches.html?f=her">For her</a><a href="workshop.html">Workshop</a><a href="story.html">Our story</a><a href="contact.html">Contact</a></nav>`
const close=`<button class="close" aria-label="Close" data-close>${icon('close')}</button>`
const fullLogo=cls=>`<a class="brand ${cls}" href="index.html" aria-label="Tekhen Paris home"><img src="media/tekhen-logo.png" alt="Tekhen Paris"></a>`
const panels=`<dialog id="menu" aria-label="Menu">${close}${fullLogo("menu-brand")}${nav}</dialog>
<dialog id="search" aria-label="Search watches">${close}<h2>Search</h2><input autofocus type="search" placeholder="Model, colour or case size" aria-label="Model, colour or case size">
<div class="matches">${models.map(m=>`<a href="${m.id}.html" data-key="${m.color} ${String(m.size).split(' / ').join(' mm ')} mm">${productImg(m)}<div>${m.id}</div>${icon('chevron')}</a>`).join('')}</div><p hidden role="status">No matches. Try another colour or model.</p></dialog>
<dialog id="zoom" aria-label="Enlarged image">${close}<div></div></dialog>`
const footer=`<footer><div>${fullLogo("footer-brand")}${nav}<div class="footer-contact"><a class="email" href="mailto:${email}">${email}</a><a class="social-link" href="https://www.instagram.com/tekhenparis/" target="_blank" rel="noopener noreferrer" aria-label="Tekhen Paris on Instagram">${icon('instagram')}</a></div></div><div><small>© ${new Date().getFullYear()} Tekhen Paris</small><a href="privacy.html">Privacy</a></div></footer>`
export const page=(name,title,description,body)=>`<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Tekhen Paris</title><meta name="description" content="${description}"><meta name="theme-color" content="${name==='home'?'#111111':'#ffffff'}">
<meta property="og:type" content="website"><meta property="og:title" content="${title} | Tekhen Paris"><meta property="og:description" content="${description}"><meta property="og:locale" content="en_GB"><link rel="icon" href="marca.svg"><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body class="${name}">${header}<main id="main">${body}</main>${footer}${panels}</body></html>`
