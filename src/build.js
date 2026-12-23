import {cpSync,writeFileSync,mkdirSync} from 'node:fs'
import {models,email} from './models.js'
import {page,icon,card,link,pic,local,productImg} from './layout.js'
mkdirSync('dist',{recursive:true})
cpSync('site','dist',{recursive:true})
const output=(file,...args)=>writeFileSync('dist/'+file+'.html',page(...args))
const slides=[
 ['e616','E616','Protected <em>by faith</em>','Black Tekhen E616 on slate'],
 ['r831','R831','True to <em>your path</em>','Blue Tekhen R831 on midnight silk']
]
const hero=`<section class="hero" aria-roledescription="carousel" aria-label="Watch collections">
<div aria-live="polite">${slides.map(([img,id,title,alt],i)=>`<a href="watches.html?f=${id}" class="slide ${i?'':'active'}" ${i?'inert':''}>${pic(img,alt,!i)}
<div class="copy"><div class="eyebrow">${id} Collection</div><h${i?2:1}>${title}</h${i?2:1}></div></a>`).join('')}</div>
<div class="bar"><div class="progress"><span>01</span><i></i>02</div>
</div></section>`
const heading=(title,label='View all')=>`<div class="heading"><h2>${title}</h2>${link('watches.html',label)}</div>`
const bestSellers=['E616b','R831','R831mp','E616g'].map(id=>models.find(model=>model.id===id))
const selection=`<section class="wrap selection" id="collection">
${heading('Our Selection','Explore watches')}
<div class="rail" aria-label="Our Selection" role="group">${bestSellers.map(card).join('')}</div>
<div class="rail-progress" aria-hidden="true"></div></section>`
const cover=(img,alt,tag,title,action='')=>`<section class="cover">${pic(img,alt,!action)}<div><div class="eyebrow">${tag}</div>${action?`<h2>${title}</h2>${action}`:`<h1>${title}</h1>`}</div></section>`
output('index','home','Hand-assembled automatic watches','Discover the E616 and R831 collections, meet the founders and visit the Tekhen Paris workshop.',hero+selection+
`<section class="duet" aria-label="Watches on the wrist">${[['wrist','him','Grey E616 worn with a navy cuff'],['portrait','her','Pink R831 on the wrist']].map(([img,x,alt])=>`<a href="watches.html?f=${x}"><figure>${pic(img,alt)}</figure><h2 class="btn">For ${x} ${icon('arrow')}</h2></a>`).join('')}</section>`+
`<p class="brand-statement">Designed with purpose. <em>Made to last.</em></p>
<section class="feature assembly">
  <figure>${pic('home-assembly','Detail of the watch movement')}</figure>
  <div>
    <h2>Assembly</h2>
    <p>Each watch is carefully assembled by hand, combining precision, intention, and timeless design.</p>
    ${link('workshop.html','Discover how','line more')}
  </div>
</section>
<a class="beyond" href="commitment.html">
  ${pic('home-beyond')}
  <div>
    <h2>Beyond <em>Watches</em></h2>
    <p>We dedicate 10% of our profits to meaningful causes.</p>
  </div>
</a>
<section class="founders-note" aria-label="A note from our founders">
  <blockquote>“We started Tekhen with a simple idea: to create something we would be proud to wear every day.”</blockquote>
  <p><strong>Alejandro &amp; Jaime</strong>Founders of Tekhen Paris</p>
  ${link('story.html','Our story','line more')}
</section>`)
const filters=[['all','All'],['him','For him'],['her','For her'],['E616','E616'],['R831','R831']]
output('watches','catalog','All watches','Explore all nine Tekhen Paris watches by collection or style.',`<section class="wrap listing"><h1>Watches</h1>
<div role="group" aria-label="Filter watches" class="filters">${filters.map(([id,name])=>`<button data-filter="${id}" aria-pressed="${id==='all'}">${name}</button>`).join('')}</div>
<div class="grid">${models.map(card).join('')}</div></section>`)

const disclosure=(name,body)=>`<details><summary>${name}${icon('plus')}</summary>${body}</details>`
const finishes={Black:'#151515',Grey:'#525252',Blue:'#0b315d',Green:'#888459',Pink:'#eac6c2',White:'#fafafa'}
for(const m of models){
 const e=m.series==='E616',hasSize=m.id==='R831'
 const back=e?'e':m.id==='R831j'?'j':'r'
 const detail=['black','grey','blue','green','rose'].includes(m.detail)
 const desc=e?`A diving bezel frames the ${m.color.toLowerCase()} dial. The inscription “Protected by faith” draws on the image of faith as a shield in Ephesians 6:16.`:`Below the hands, the ${m.color.toLowerCase()} dial carries a question from Romans 8:31. “If God is for us, who can be against us?”`
 const spec=[
   ['Movement','TMI NH35A automatic'],['Case','Stainless steel'],['Diameter',m.size+' mm'],
   ['Hour and minute hands','Silver'],['Seconds hand',m.secondsHand],
   ['Crystal',m.type==='her'?'Sapphire':'Sapphire with mineral date magnifier'],['Water resistance','20 ATM / 20 bar']
 ]
 const dest='contact.html?model='+m.id+'&amp;mm='+(hasSize?36:m.size)
 const related=models.filter(a=>a.id!==m.id).sort((a,b)=>Number(b.series===m.series)-Number(a.series===m.series)).slice(0,4)
 const variants=models.filter(a=>a.series===m.series&&a.type===m.type)
 output(m.id,'product',m.id+' · '+m.color+' · '+m.size+' mm',`Tekhen ${m.id} automatic watch with a ${m.color.toLowerCase()} dial and sapphire crystal. Explore the details and enquire about availability.`,`
 <aside class="quick"><span>${m.id} · €${m.price}</span>${link(hasSize?'#size':dest,hasSize?'Choose size':'Enquire','btn dark')}</aside>
 <div class="crumb"><a href="watches.html">Watches</a> ${icon('chevron')} <a href="watches.html?f=${m.series}">${m.series} Collection</a></div>
 <section class="product-main">
 <div class="gallery">
 <button class="stage" aria-label="Enlarge image">${productImg(m,true)}${icon('zoom')}</button>
 <div class="thumbs"><button aria-label="Front view" aria-pressed="true">${productImg(m)}</button>
 ${local(m)?'':'<button aria-label="Dial detail" aria-pressed="false"><img class="macro" src="media/'+m.id+'-preview.webp" alt="'+m.id+' dial with a '+m.secondsHand.toLowerCase()+' seconds hand" loading="lazy"></button>'}
 <button aria-label="Back view" aria-pressed="false"><img class="pack" src="media/reverso-${back}.webp" alt="Case back and bracelet of the ${m.id}" loading="lazy"></button>
 ${detail?`<button aria-label="Watch in detail" aria-pressed="false">${pic(m.detail,'Tekhen '+m.id)}</button>`:''}
 <button aria-label="Movement" aria-pressed="false">${pic('rotor','Close-up of an automatic movement')}</button></div>
 <small class="note">Studio views are AI-generated. Please ask us for photographs of the watch before ordering.</small>
 </div>
 <div class="info"><div class="label">${m.series} Collection</div><h1>${m.id}</h1>
 <div class="price">€${m.price}</div><p>${desc}</p>
 <div class="choices">Dial <strong>${m.color}${m.color==='Blue'?(m.id==='R831j'?' · Five-link bracelet':' · Three-link bracelet'):''}</strong>
 <div>${variants.map(a=>`<a href="${a.id}.html" aria-label="${a.color} ${a.id}" title="${a.color} · ${a.id}" style="--finish:${finishes[a.color]}" ${a.id===m.id?'aria-current="page"':''}>${a.color==='Blue'?' <span>'+a.id+'</span>':''}</a>`).join('')}</div></div>
 <div class="sizes" id="size">Case size ${hasSize?'<button aria-pressed="true" data-size="36">36 mm</button><button aria-pressed="false" data-size="40">40 mm</button>':'<strong>'+m.size+' mm</strong>'}</div>
 ${link(dest,'Check availability','btn dark inquire')}
 ${disclosure('Specifications',`<dl>${spec.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`)}
 ${disclosure('Assembly and delivery','<p>We assemble each watch by hand and test its accuracy and water resistance. Allow 2 to 4 weeks for delivery. We’ll confirm availability, timing and shipping details by email.</p>')}
 ${disclosure('Warranty and returns','<p>For warranty questions or returns, please send us your watch reference and delivery date.</p>'+link(dest,'Contact us'))}
 </div></section><section class="wrap related">${heading('More watches')}<div class="grid">${related.map(card).join('')}</div></section>`)
}
const stages=[
  ['assembly-dial','The dial','Metallic dial with luminous hour markers and a date window',
   'Each dial has a metallic finish that catches the light as you turn your wrist, revealing subtle shifts in colour.',
   'Sunlight recharges the luminous material in the hour markers. At night, they glow softly so you can read the time in the dark.'],
  ['assembly-hands','The hands','Silver-tone hour and minute hands and a gold-tone seconds hand',
   'The hour and minute hands have luminous inlays that recharge in sunlight. After dark, they glow alongside the hour markers.',
   'Where we use a gold-tone seconds hand, we match its finish to the gold accents on the dial.'],
  ['assembly-case','904L stainless steel','Steel case and bezel',
   'The case sits against your skin for hours at a time. We chose 904L stainless steel because its high nickel and molybdenum content helps it resist corrosion from daily exposure to perspiration.',
   'Look along the rim of the case. As you turn your wrist, a thin line of reflected light follows the steel edge around the bezel.'],
  ['E616b-preview','Sapphire crystal','Sapphire crystal with a date magnifier at three o’clock',
   'The crystal is the surface you look through every time you check the hour. We chose sapphire for its hardness, which helps keep everyday scratches out of your line of sight.',
   'On models with a date magnifier, a separate mineral glass lens makes the numerals easier to read while keeping the opening in the dial small.'],
  ['reverso-e','The TMI NH35A','Rear view of the watch and its automatic movement',
   'Turn the watch over to see the rotor. This weighted part swings as you move your wrist, winding the spring that powers the hands and the date display.',
   'You can also wind the NH35A by hand using the crown. Fully wound, it stores enough energy to run for more than 41 hours, even when you take it off.']
]
output('workshop','workshop','Assembly','See how we assemble each Tekhen Paris watch by hand and how an automatic movement works.',
`<section class="cover bench">
  ${pic('desk','Tekhen watches and tools on the workbench',true)}
  <div><div class="eyebrow">Assembly</div>
    <h1>Made by Hand, <em>One by One</em></h1>
    <a class="line" href="#process">Explore the details ${icon('down')}</a>
  </div>
</section>
<section id="process" aria-labelledby="materials-title">
  <div class="bench-intro">
    <h2 id="materials-title">Materials <em>That Matter</em></h2>
    <p>We assemble our watches by hand, one at a time. Look closely at the pieces we choose and how they work together.</p>
  </div>
  <div class="assembly-tour">
    <div class="parts">
      <div class="part-photos">${stages.map(([img,,alt],i)=>`<div class="part${i===0?' current':''}" aria-hidden="${i!==0}">${pic(img,alt)}</div>`).join('')}</div>
      <nav aria-label="Assembly steps">${stages.map(([,title],i)=>`<a href="#step-${i+1}" aria-label="Step ${i+1}: ${title}" ${i===0?'aria-current="step"':''}>0${i+1}</a>`).join('')}</nav>
    </div>
    <div class="chapters">${stages.map(([,title,,text,detail],i)=>`<section id="step-${i+1}">
      <div class="eyebrow">0${i+1} &nbsp; / &nbsp; 0${stages.length}</div>
      <h3>${title}</h3><p>${text}</p><p>${detail}</p>
    </section>`).join('')}</div>
  </div>
  <p class="bench-outro">Nothing unnecessary. <em>Nothing accidental.</em></p>
</section>
<section class="automatic">
  <h2>What Is an Automatic Watch?</h2>
  <p>The NH35A turns the motion of your wrist into six small advances of the seconds hand every second. A spring stores the energy and a mechanical regulator sets the pace, all without a battery.</p>
  <div class="inside">
    <video src="media/movement.mp4" controls muted loop playsinline preload="metadata" aria-label="Close-up of the mechanical movement in motion"></video>
    <div><h3>How Does It Work?</h3>
      <ol>
        <li><h4>The rotor winds the spring</h4><p>The rotor swings in either direction. A winding mechanism turns both directions of travel into the same winding action, tightening the mainspring inside a drum called the barrel.</p></li>
        <li><h4>The gears carry the energy</h4><p>As the mainspring unwinds, it turns the barrel. A train of gears carries that energy to the escapement. The ratios between the gears let the hands turn at different speeds.</p></li>
        <li><h4>The balance sets the rhythm</h4><p>A fine hairspring draws the balance wheel back and forth three times a second. With each half-swing, the escapement lets the gears advance one step and gives the balance a tiny push to keep it moving.</p></li>
      </ol>
    </div>
  </div>
</section>
<section class="meaning">
  <h2>Why It Matters</h2>
  <p>An automatic watch isn’t disposable. It doesn’t depend on batteries or trends. It’s something you wear, live with, and make your own over time.</p>
  <p><em>A timepiece made to stay with you.</em></p>
  ${link('watches.html','Explore watches','line more')}
</section>`)
output('commitment','commitment','Our commitment to giving back','Tekhen donates 10% of annual profits to a different non-profit organisation each year.',
`<article class="prose">
  <h1>Our commitment to giving back</h1>
  <p>At Tekhen, we believe in making a difference. That's why we're committed to donating <strong>10% of our annual profits</strong> to a non-profit organization that shares our values.</p>
  <p>Each year, we partner with a new NGO to support meaningful causes, so that our success contributes to a greater good.</p>
  <p>When you choose our watches, you're not only investing in quality and style, but you're also helping to create positive change.</p>
  <p>Thank you for being part of our adventure. Together, we can make a real impact.</p>
  <h2>Get ready! We'll be announcing the details of this year's NGO soon.</h2>
</article>`)
output('story','editorial','Our story','Meet Alejandro and Jaime, childhood friends and founders of Tekhen Paris.',
`<section class="story-photo">${pic('founders','Alejandro and Jaime, founders of Tekhen Paris',true)}</section>
<article class="prose about-story">
  <h1>About us</h1>
  <p class="story-intro">Founded in 2024, Tekhen Paris was born from a desire to inspire a new generation of ambitious individuals through unique, meaningful timepieces. Each watch is meticulously assembled with precision, reflecting our unwavering commitment to excellence and craftsmanship. To us, a watch is not just an accessory, it’s a reflection of one’s aspirations and unique style.</p>
  <h2>Our Team</h2>
  <p>We are Alejandro and Jaime, lifelong friends, engineers, and now co-founders of Tekhen.</p>
  <p>We grew up together, always curious, always chasing new interests, and always dreaming of building something of our own. Since we were kids, we’ve shared a passion for discovering how things work, diving deep into whatever caught our attention, and challenging each other to go further.</p>
  <p>But Tekhen is more than a watch brand. It’s a reflection of our friendship, of what it means to have someone by your side who believes in you, who inspires you, and who shares your vision. We truly believe that having the right partner, both in business and in life, makes all the difference. It’s what has brought us here.</p>
  <p>This is just the beginning. We’re building Tekhen with heart, with purpose, and with the hope that each watch inspires the same drive and ambition that brought us together.</p>
  <p class="story-thanks">Thanks for being part of our journey.</p>
</article>`)
output('contact','contact','Contact us','Ask Tekhen Paris about a watch, its availability or delivery.',`
<section class="contact-grid"><div><div class="label">Tekhen Paris</div><h1>Contact us</h1>
<p>Have a question about a watch? Choose a model and write to us, or email us directly.</p>
<a class="email" href="mailto:${email}">${email}</a>
<button id="copyMail">Copy address</button><span role="status" id="status"></span></div>
<form id="inquiry"><label>Name<input name="name" autocomplete="name" maxlength="90" placeholder="Your name"></label>
<label>Watch<select name="model"><option value="">General enquiry</option>${models.map(m=>String(m.size).split(' / ').map(s=>`<option value="${m.id}-${s}">${m.id} · ${m.color} · ${s} mm</option>`).join('')).join('')}</select></label>
<label>Message<textarea required rows="5" name="message" maxlength="900" placeholder="How can we help?"></textarea></label>
<button class="btn dark" type="submit">Open email draft ${icon('mail')}</button>
<p>You can review and send your draft in your email app. <a href="privacy.html">Privacy</a></p></form></section>`)
output('privacy','privacy','Privacy','How Tekhen Paris handles email enquiries.',`
<article class="prose"><h1>Privacy</h1><h2>Email enquiries</h2><p>The contact form creates a draft in your email app. This website does not store the information you enter. When you send your email, Tekhen Paris receives your email address and the information you include so we can reply.</p>
<p>To ask about your information or request its deletion, email <a href="mailto:${email}">${email}</a>.</p></article>`)
