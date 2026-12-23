{
const $=i=>document.getElementById(i),A=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(k,x='')=>`<svg viewBox="${SVG[k][0]}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${x}>${SVG[k][1]}</svg>`;
const vb=k=>SVG[k][0].split(' ').map(Number);
A('[data-m]').forEach(e=>e.innerHTML=`<span class="vh">${e.dataset.m}</span>${svg('sm_'+e.dataset.m.toLowerCase())}`);
A('[data-svg]').forEach(e=>e.innerHTML=svg(e.dataset.svg));
let tm;const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(tm);tm=setTimeout(()=>$('toast').classList.remove('on'),2200)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m||'Gekopieerd')}catch{toast('Kopiëren lukt niet in deze weergave')}};
const chips=(el,items,cur,fn)=>{el.innerHTML=items.map(([k,l])=>`<button data-k="${esc(k)}" aria-pressed="${k==cur}">${esc(l)}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;A('button',el).forEach(x=>x.setAttribute('aria-pressed',x==b));fn(b.dataset.k)}};

/* downloads */
let DL=null;
(async()=>{if(!window.claude)DL={save:async({filename,data})=>{// buiten Claude: gewone browserdownload
 const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),l=document.createElement('a');l.href=u;l.download=filename;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3)}};
 else try{DL=await window.claude?.use?.('downloads')}catch{}if(DL)document.body.classList.add('dl');else $('nodl').hidden=false})();
const save=async(filename,data)=>{try{await DL.save({filename,data});toast('Opgeslagen')}catch(e){if(e?.code!='declined')toast(e?.code=='rate_limited'?'Even wachten en opnieuw proberen':'Opslaan lukt niet in deze weergave')}};
const toPng=(src,w,h)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);c.toBlob(b=>b?ok(b):no(),'image/png')};i.onerror=no;i.src=src});
const svgPng=(s,w,h)=>toPng('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s),w,h);
const webpPng=async u=>{const b=await(await fetch(u)).blob(),url=URL.createObjectURL(b),m=await createImageBitmap(b);const p=await toPng(url,m.width,m.height);URL.revokeObjectURL(url);return p};
const file=(k,c='#121212')=>{const v=vb(k);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${SVG[k][0]}" width="${v[2]}" height="${v[3]}" fill="none">${SVG[k][1].replaceAll('currentColor',c)}</svg>`};
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'');

/* pagina's */
const PG=[['foundations','Foundations','h_foundations','Ons fundament bepaalt onze keuzes. Het geeft richting aan onze producten, communicatie en de manier waarop we de industrie willen veranderen.'],
['logo','Logo','wordmark','Ons logo is geen decoratie. Het is een standpunt. Consistent gebruikt, altijd herkenbaar en nooit aangetast door uitzonderingen.'],
['color','Color','h_color','Kleur is geen sfeer, het is communicatie. Onze palet is bewust beperkt en altijd ingezet met een reden.'],
['typography','Typography','h_typography','Wij gebruiken typografie om te informeren, niet om te verleiden. Onze letters zijn strak, functioneel en altijd leesbaar.'],
['photography','Photography','h_photography','Beelden vertellen wat woorden niet hoeven te zeggen. Onze fotografie is eerlijk, direct en vrij van overdrijving.'],
['graphics','Graphics','h_graphics','Grafische elementen ondersteunen de boodschap. Nooit ter decoratie, altijd met functie.'],
['products','Products','h_products','Onze producten zijn het bewijs van onze overtuiging. Hoe ze worden afgebeeld, bepaalt hoe ze worden begrepen.'],
['application','Application','h_application','Goede toepassing is consistentie in de praktijk. Dit laat zien hoe alles samenkomt in de echte wereld.'],
['resources','Resources','h_resources','Alles wat je nodig hebt om Upfront correct te gebruiken. Eén plek, geen uitzonderingen.'],
['stadsmarkt','Stadsmarkt',null,'Waar eten weer een herkomst heeft. Dezelfde Upfront-overtuiging, maar warmer, landelijker en huiselijker.']];
$('nav').innerHTML=PG.map(p=>`<a href="#${p[0]}">${p[1]}</a>`).join('');
$('cards').innerHTML=PG.map(p=>!p[2]?`<a class="smcard" href="#${p[0]}"><span><h2 aria-label="Upfront Stadsmarkt">${svg('sm_logo')}</h2><p>${p[3]}</p></span><img src="img/smhero.webp" alt=""></a>`:`<a href="#${p[0]}">${svg(p[2],p[2]=='wordmark'?'class="w"':'')}<h2>${p[1]}</h2><p>${p[3]}</p></a>`).join('');
A('.pg[data-t]').forEach(m=>{if(!m.querySelector('.smtop'))m.insertAdjacentHTML('afterbegin',`<div class="hero"><h1>${m.dataset.t}</h1></div>`);
 m.querySelector('.intro').insertAdjacentHTML('beforeend',`<nav class="idx" aria-label="Op deze pagina"><b>Op deze pagina</b>${A('section',m).map(s=>`<a href="#${s.id}">${s.querySelector('h2').textContent}</a>`).join('')}</nav>`)});
const menu=o=>{$('nav').classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'Sluit':'Menu'};
$('mb').onclick=()=>menu(!$('nav').classList.contains('open'));
const go=()=>{const h=location.hash.slice(1),t=h?$(h):null,p=t?.closest('.pg')||$('home');
 A('.pg').forEach(m=>m.hidden=m!=p);document.body.classList.toggle('sm',p.id=='stadsmarkt');menu(false);A('dialog[open]').forEach(d=>d.close());
 A('#nav a').forEach(a=>a.hash=='#'+p.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const i=PG.findIndex(x=>x[0]==p.id),a=PG[i-1],b=PG[i+1];
 $('next').hidden=i<0;$('next').innerHTML=i<0?'':`<a href="#${a?a[0]:'home'}"><span>Vorige</span>${a?a[1]:'Home'}</a><a href="#${b?b[0]:'home'}"><span>Volgende</span>${b?b[1]:'Home'}</a>`;
 if(t&&t!=p)t.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'})};
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.id!='up'&&a.hash==location.hash)go()});
$('up').onclick=e=>{e.preventDefault();scrollTo({top:0})};
A('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()})});

/* beeld */
const pic=(n,alt)=>`<button class="ph" data-src="img/${n}.webp"><img src="img/${n}.webp" alt="${esc(alt)}" loading="lazy"></button>`;
document.addEventListener('click',e=>{const b=e.target.closest('.ph');if(!b)return;const i=$('lb').querySelector('img');i.src=b.dataset.src;i.alt=b.querySelector('img').alt;$('lb').showModal()});
$('phg').innerHTML=['Drie sporters op de atletiekbaan','Schep Pre PRO boven een pot','Vrouw met een fles in een kas','Twee sporters op een tribune','Twee mannen in de deur van een winkel','Flessen eiwitlimonade met waterdruppels','Vrouw met verpakkingen in een grasveld','Lachende vrouw bij een bakstenen muur','Boot op een meer'].map((a,i)=>pic('ph'+(i+1),a)).join('');
$('phc').innerHTML=pic('ph10','Hand vangt een gel')+pic('ph11','Sporter met armen boven zijn hoofd, Duursport PRO');$('phw').innerHTML=pic('ph12','Hardloper in beweging, Duursport PRO');
$('ilg').innerHTML=['Winkelinterieur','Gesprek aan de balie','Hardlopers en fietsers in de duinen','Winkel op de hoek','Mensen in een weids landschap','Deur met huisnummer 8'].map((a,i)=>pic('illu'+(i+1),a+', aquarel')).join('');
$('rng').innerHTML=['Doosje electrolytes','Drie doosjes electrolytes','Detail van electrolytes','Pot creatine','Stapel potten creatine','Detail van een pot creatine','Vitaminepot','Drie vitaminepotten','Detail van vitaminepotten'].map((a,i)=>pic('render'+(i+1),a)).join('');
$('ap1').innerHTML=pic('ap_hand','Productpagina op een telefoon')+`<div class="g2">${pic('ap_imac','Website op een desktop')}${pic('ap_flyer','Flyer met kortingscode')}</div>`;
$('ap2').innerHTML=pic('ap_phones','Drie social stories')+pic('ap_story','Stories met product en aanbieding');
$('ap3').innerHTML=pic('ap_bill','Verlichte etalage in de avond')+`<div class="g2" style="margin:clamp(12px,2.2vw,32px) 0">${pic('ap_board','Stoepbord Upfront Foodstore')}${pic('ap_lightbox','Lichtbak aan de gevel')}</div>`+pic('ap_cube','Verlichte kubus met beeldmerk');
$('ap4').innerHTML=pic('ap_box','Kartonnen verzenddoos')+pic('ap_tape','Rollen kraft tape');
$('aig').innerHTML=['Blikje caffeine in tegenlicht','Twee flessen eiwitlimonade tegen een blauwe lucht','Blikje dat openspat'].map((a,i)=>pic('ai'+(i+1),a)).join('');
$('lbs').innerHTML=pic('lab1','Labels op langwerpige verpakkingen: doos, reep, blik, gel en chocolade')+pic('lab2','Labels op horizontale verpakkingen: boter, zout, sachet, oesters, eieren en mosselen');
$('tds').innerHTML=['Goed: juiste gewichten en groottes','Goed: juiste fonts, gewichten en groottes','Geen koppen in P22 Mackinac Pro','Niet alles in hoofdletters','Letters niet uit elkaar trekken','Letters niet vervormen','Niveaus niet te dicht bij elkaar in grootte','Geen kleuren met weinig contrast'].map((a,i)=>`<figure><img class="box" src="${TD[i]}" alt=""><figcaption>${a}</figcaption></figure>`).join('');

/* logo */
const at=(k,x,y,w)=>{const v=vb(k),s=w/v[2];return`<g transform="translate(${x} ${y}) scale(${s}) translate(${-v[0]} ${-v[1]})">${SVG[k][1]}</g>`};
const LK={
woordmerk:['Woordmerk','Voor contexten waar herkenning van de naam telt, zoals persmateriaal en co-branding.',[783,132],()=>SVG.wordmark[1]],
beeldmerk:['Beeldmerk','Als het woordmerk elders al duidelijk zichtbaar is: app-icoon, favicon, profielfoto. Altijd klein, als merkelement.',[80,80],()=>SVG.seal[1]],
staand:['Staand','Beeldmerk boven het woordmerk, voor compacte en gecentreerde plekken.',[210,196],()=>at('seal',39,0,132)+at('wordmark',0,160.6,210)],
liggend:['Liggend','Beeldmerk naast het woordmerk, voor lage en brede plekken.',[310,102],()=>at('seal',0,0,102)+at('wordmark',122,35.2,188)],
slogan:['Beeldmerk en slogan','Zoals op de achterkant van onze producten.',[258,232],()=>at('seal',43,0,172)+at('slogan',0,205.4,258)],
sloganliggend:['Slogan liggend','Beeldmerk met de slogan ernaast.',[434,162],()=>at('seal',0,0,162)+at('slogan',196,69,238)]};
const inner=k=>LK[k][3](),lsvg=(k,c)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LK[k][2].join(' ')}" width="${LK[k][2][0]}" height="${LK[k][2][1]}" fill="none">${inner(k).replaceAll('currentColor',c)}</svg>`;
let lk='woordmerk',lb='#FFFFFF',cs=false;const lc=()=>lb=='#000000'?'#FFFFFF':'#121212';
const drawL=()=>{const[w,h]=LK[lk][2],e=$('lv');e.style.background=lb;e.style.color=lc();
 let z='';if(cs){const u=lk=='woordmerk'?[94/w*100,100]:null;// vrije ruimte = de U van het woordmerk
  if(u){const U=(x,y)=>`<i style="${x};${y};width:${u[0]}%;height:100%;opacity:.18"><svg viewBox="0 0 98 132" fill="none">${SVG.wordmark[1].match(/<path[^>]*>/)[0]}</svg></i>`;
   z=`<div class="cs" style="left:-${u[0]}%;right:-${u[0]}%;top:-100%;bottom:-100%"></div><div class="cs" style="inset:0"></div>`+['left:-12%','right:-12%'].flatMap(x=>['top:-100%','bottom:-100%'].map(y=>U(x,y))).join('').replaceAll('<i style="','<i style="position:absolute;')}}
 e.innerHTML=`<div class="lk ${w/h<1.6?'sq':''}">${`<svg viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-label="${LK[lk][0]}">${inner(lk)}</svg>`}${z}</div>`;$('lvt').textContent=cs&&lk=='woordmerk'?'Vrije ruimte: rondom het woordmerk blijft altijd minimaal één letter U leeg.':LK[lk][1];
 $('lvc').hidden=lk!='woordmerk';$('lvc').textContent=cs?'Verberg vrije ruimte':'Toon vrije ruimte';$('lvc').setAttribute('aria-pressed',cs)};
chips($('lvv'),Object.entries(LK).map(([k,v])=>[k,v[0]]),lk,k=>{lk=k;if(k!='woordmerk')cs=false;drawL()});
chips($('lvb'),[['#FFFFFF','Wit'],['#000000','Zwart'],['#F3F0EB','Crème']],lb,k=>{lb=k;drawL()});
$('lvc').onclick=()=>{cs=!cs;drawL()};
$('lvy').onclick=()=>copy(lsvg(lk,lc()),'SVG gekopieerd');
const ln=()=>`upfront-${lk}-${lc()=='#FFFFFF'?'wit':'zwart'}`;
$('lvs').onclick=()=>save(ln()+'.svg',lsvg(lk,lc()));
$('lvp').onclick=async()=>{const[w,h]=LK[lk][2],s=2400/w;save(ln()+'.png',await svgPng(lsvg(lk,lc()),2400,Math.round(h*s)))};
drawL();
$('warp').innerHTML=[...SVG.wordmark[1].matchAll(/<path[^>]*>/g)].map((m,i,a)=>{const t=i/(a.length-1)-.5;return`<g transform="translate(22 ${18+Math.abs(t)*22}) scale(.327 ${.42-Math.abs(t)*.24}) rotate(${-t*7} 390 66)">${m[0]}</g>`}).join('');
$('outl').innerHTML=svg('wordmark').replaceAll('fill="currentColor"','fill="none" stroke="currentColor" stroke-width="3"');

/* kleur */
const rgb=h=>[0,2,4].map(i=>parseInt(h.replace('#','').substr(i,2),16));
const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const on=h=>cr(h,'#FFFFFF')>=3?'#FFFFFF':'#121212';
const sw=(c,r)=>`<button class="sw ${r||''} ${c[1]=='FFFFFF'?'e':''}" data-hex="#${c[1]}" style="background:#${c[1]};color:${on(c[1])}"><b>${c[0]}</b><em>HEX ${c[1]}${r?' &nbsp; ':'<br>'}R ${rgb(c[1])[0]} G ${rgb(c[1])[1]} B ${rgb(c[1])[2]}</em><span>Kopieer HEX</span></button>`;
$('sw1').innerHTML=PAL.slice(0,4).map(c=>sw(c)).join('');$('sw2').innerHTML=PAL.slice(4,6).map(c=>sw(c)).join('');
$('sw3').innerHTML=PAL.slice(6).map((c,i)=>sw(c,i?'r':'')).join('');$('sw3').firstChild.style.minHeight='160px';
document.addEventListener('click',e=>{const b=e.target.closest('[data-hex]');if(b)copy(b.dataset.hex,b.dataset.hex+' gekopieerd')});
const css=()=>':root {\n'+PAL.map(c=>`  --upfront-${slug(c[0])}: #${c[1]};`).join('\n')+'\n}\n';
const cj=()=>JSON.stringify({merk:PAL.map(c=>({naam:c[0],groep:c[2],hex:'#'+c[1],rgb:rgb(c[1])})),smaken:FLAV.map(f=>({naam:f[0],pantone:f[1],schermkleur:f[2]}))},null,2);
$('ccss').onclick=()=>copy(css(),'CSS-variabelen gekopieerd');$('cjson').onclick=()=>save('upfront-kleuren.json',cj());
const C=PAL.slice(0,7);$('con').innerHTML='<tr><th>Achtergrond</th>'+C.map(c=>`<th scope="col">Tekst ${c[0].toLowerCase()}</th>`).join('')+'</tr>'+C.map(b=>`<tr><th scope="row">${b[0]}</th>${C.map(t=>{const r=cr(b[1],t[1]);return`<td class="${r<3?'bad':''}" style="background:#${b[1]};color:#${t[1]};${b[1]=='FFFFFF'?'outline:1px solid #ddd;outline-offset:-4px;':''}">${t==b?'':r<3?`<span style="color:${on(b[1])}">niet ${r.toFixed(1).replace('.',',')}</span>`:'Aa '+r.toFixed(1).replace('.',',')}</td>`}).join('')}</tr>`).join('');
const fl=()=>{const q=$('fq').value.toLowerCase().trim(),r=FLAV.filter(f=>(f[0]+' '+f[1]).toLowerCase().includes(q));$('fc').textContent=r.length+(r.length==1?' kleur':' kleuren');$('fl').innerHTML=r.map(f=>`<button data-hex="${f[2]}"><i style="background:${f[2]};color:${on(f[2])}">${esc(f[0])}</i>Pantone ${esc(f[1])}<br>${f[2]}</button>`).join('')||'<p>Geen smaak gevonden. Zoek op een deel van de naam of het Pantone-nummer.</p>'};
$('fq').oninput=fl;fl();$('pvc').innerHTML=PAL.slice(0,5).map(c=>`<i style="background:#${c[1]};width:34px;height:64px;border-radius:3px"></i>`).join('');

/* stadsmarkt */
const SM=[['Weidegroen','4E6A3B','Ankerkleur. Logovlakken, signing, footer en knoppen. Vervangt het Performance-rood als merkdrager.'],['Oogstgoud','D9A03A','Warmte en ambacht. Highlights, prijsaccenten, stickers en iconen.'],['Zomerlucht','9EC3E6','Ruimte en frisheid. Achtergronden, koel- en versafdeling, digitale vlakken.'],['Zonlicht','FBEEC1','Licht en zachtheid. Grote vlakken, achtergronden van labels en schapkaarten.']],
SB=[['Linnen','F7F2E7','Warme achtergrond'],['Melk','FFFDF8','Lichte achtergrond'],['Aarde','2A251F','Tekstkleur']],
ST=[['Aarde 70%','5F5A53','secundaire tekst'],['Aarde 20%','D4CEC2','lijnen, disabled'],['Aarde 12%','E4DED2','randen, scheidingen'],['Aarde 4%','F2ECE0','sectievlakken']];
const ssw=(c,r)=>`<button class="sw ${r||''} ${c[1]=='FFFDF8'?'e':''}" data-hex="#${c[1]}" style="background:#${c[1]};color:${lum(c[1])<.2?'#FFFDF8':'#2A251F'}"><b>${c[0]}</b><em>${c[2]}</em><em class="hx">HEX ${c[1]}${r?' &nbsp; ':'<br>'}R ${rgb(c[1]).join(' · ').replace(' · ',' G ').replace(' · ',' B ')}</em></button>`;
$('smk').innerHTML=SM.map(c=>ssw(c)).join('');$('smb').innerHTML=SB.map(c=>ssw(c)).join('');$('smt').innerHTML=ST.map(c=>ssw(c,'r')).join('');
$('smi').innerHTML=['Schapen in een weide','Poel in het gras','Tarwe onder een wolkenlucht','Paardenbloemen in de zon','Koeien op heuvels in de avond','Groene vallei met vuurvliegjes','Koe op een heuvel','Vissersboot op stil water','Koe aan de waterkant','Vissersboot met meeuwen','Handen oogsten bladgroente','Verse vis'].map((a,i)=>pic('sm'+(i+1),a+', illustratie')).join('');
$('smst').innerHTML=[['Blender Display',140,'',500],['Blender H1',64,'105%',500],['Blender H2',44,'120%',500],['Blender H3',28,'120%',500],['Blender Body',18,'150%',400],['Blender Small',14,'150%',400],['Blender Label',13,'130%',700,'TOMATEN · 500 G · €3,95'],['Mackinac Subhead',28,'125%',0],['Mackinac Accent',48,'115%',0],['Mackinac Detail',16,'145%',0]].map(t=>`<tr><td>${t[0]}</td><td>${t[1]} px</td><td>${t[2]||'niet vastgelegd'}</td><td>${t[3]?`<span style="font-weight:${t[3]};font-size:${Math.min(t[1],64)}px;line-height:1.1">${t[4]||'Oogst van vandaag'}</span>`:`<span role="img" aria-label="Vers van het land." style="display:block;color:#2a251f">${svg('sm_acc',`height="${t[1]*.98}"`)}</span>`}</td></tr>`).join('');

/* typografie */
const TR={headline:['Headline','700',72,.9,'',true],subhead:['Subhead','500',36,1.1,'Echte mensen, echte producten,\nechte ingrediënten.'],body:['Body','400',20,1.2,'We laten dingen zien zoals ze zijn. Geen filters, geen overdrijving. Geen verborgen ingrediënten. Geen misleidende claims. Wat je ziet, is wat je eet.']};
TR.headline[4]='Tijd voor\nde nieuwe\nstandaard';
let tr='headline';const td=()=>{const r=TR[tr],s=+$('ts').value,l=Math.round(s*r[3]);$('tl').textContent=`Lettergrootte ${s} pt, regelafstand ${l} pt`;Object.assign($('tt').style,{fontWeight:r[1],fontSize:s+'px',lineHeight:l+'px',textTransform:r[5]?'uppercase':'none',whiteSpace:'pre-line'});$('tc').textContent=`Blender ${{700:'Bold',500:'Medium',400:'Book'}[r[1]]} ${s}/${l}, grootte × ${String(r[3]).replace('.',',')}, letterspatiëring -2%`};
const tset=k=>{tr=k;$('ts').value=TR[k][2];$('tt').textContent=TR[k][4];td()};chips($('tr'),Object.entries(TR).map(([k,v])=>[k,v[0]]),tr,tset);tset(tr);$('ts').oninput=td;
$('ty').onclick=()=>{const r=TR[tr],s=+$('ts').value;copy(`font-family: Blender;\nfont-weight: ${r[1]};\nfont-size: ${s}px;\nline-height: ${r[3]};\nletter-spacing: -0.02em;${r[5]?'\ntext-transform: uppercase;':''}`,'CSS gekopieerd')};

/* iconen */
let ic='i_cafe';$('ic').innerHTML=ICONS.map(i=>`<button data-i="${i[0]}" aria-pressed="${i[0]==ic}">${svg(i[0])}${i[1]}</button>`).join('');
const icn=()=>{const n=ICONS.find(i=>i[0]==ic)[1];$('icn').textContent='Gekozen: '+n;return'upfront-icoon-'+slug(n)};icn();
$('ic').onclick=e=>{const b=e.target.closest('button');if(!b)return;ic=b.dataset.i;A('button',$('ic')).forEach(x=>x.setAttribute('aria-pressed',x==b));icn()};
$('icy').onclick=()=>copy(file(ic),'SVG gekopieerd');$('ics').onclick=()=>save(icn()+'.svg',file(ic));
$('icp').onclick=async()=>{const v=vb(ic),s=1024/Math.max(v[2],v[3]);save(icn()+'.png',await svgPng(file(ic),Math.round(v[2]*s),Math.round(v[3]*s)))};

/* producten */
const nl=n=>String(n).replace('.',','),dim=p=>p.h?`${nl(p.b)} × ${nl(p.h)}${p.d?' × '+nl(p.d):''} cm`:'Afmeting ontbreekt';
PACK.forEach(p=>p.key=p.k||p.id);
let pt='Alles';const TY=['Alles',...new Set(PACK.map(p=>p.t))];
const pg=()=>{const q=$('pq').value.toLowerCase().trim(),r=PACK.filter(p=>(pt=='Alles'||p.t==pt)&&(p.n+p.m+p.use.join(' ')+(p.vol||'')).toLowerCase().includes(q));
 $('pg').innerHTML=r.map(p=>`<button class="pc" data-p="${p.key}"><span class="im"><img src="pack/${p.id}.webp" alt="" loading="lazy"></span><span class="tx"><b>${p.n}</b><small>${dim(p)}</small><small>${p.use.join(', ')||'Nog geen product gekoppeld'}</small>${p.check?'<span class="chk">Controleren</span>':''}</span></button>`).join('')||'<p>Niets gevonden. Probeer een productnaam zoals creatine of een vorm zoals pot.</p>'};
chips($('pt'),TY.map(t=>[t,t]),pt,k=>{pt=k;pg()});$('pq').oninput=pg;pg();
const openP=k=>{const p=PACK.find(x=>x.key==k);let u='cm';const f=v=>u=='cm'?nl(v)+' cm':Math.round(v*10)+' mm';
 const d=()=>{$('pd').querySelector('.in').innerHTML=`<div class="st"><div class="wr"><img src="pack/${p.id}.webp" alt="${esc(p.n)}">${p.h?`<div class="dw"><span>${f(p.b)}</span></div><div class="dh"><span>${f(p.h)}</span></div>`:''}</div></div><div class="if"><h2>${p.n}</h2><dl><dt>Type</dt><dd>${p.t}</dd>${p.h?`<dt>Breedte</dt><dd>${f(p.b)}</dd><dt>Hoogte</dt><dd>${f(p.h)}</dd>${p.d?`<dt>Diepte</dt><dd>${f(p.d)}</dd>`:''}`:''}${p.vol?`<dt>Inhoud</dt><dd>${p.vol}</dd>`:''}<dt>Materiaal</dt><dd>${p.m}</dd><dt>Producten</dt><dd>${p.use.join('<br>')||'Nog geen product gekoppeld'}</dd>${p.orig?`<dt>In Figma</dt><dd>${p.orig}</dd>`:''}</dl>${p.check?`<p class="nt"><b>Controleren.</b> ${p.check}</p>`:''}<div class="act" style="margin-top:20px">${p.h?`<button class="b" id="du">Toon in ${u=='cm'?'mm':'cm'}</button><button class="b" id="dc">Kopieer maten</button>`:''}<button class="b k dlo" id="dp">Packshot PNG</button></div></div>`;
 if(p.h){$('du').onclick=()=>{u=u=='cm'?'mm':'cm';d();$('du').focus()};$('dc').onclick=()=>copy(`${p.n}: ${[p.b,p.h,p.d].filter(Boolean).map(f).join(' × ')} (b × h${p.d?' × d':''})`,'Maten gekopieerd')}
 $('dp').onclick=async()=>{try{save('upfront-'+slug(p.n)+'.png',await webpPng(`pack/${p.id}.webp`))}catch{toast('Packshot laden lukt niet')}}};d();$('pd').showModal()};
$('pg').onclick=e=>{const b=e.target.closest('[data-p]');if(b)openP(b.dataset.p)};
const SZ=PACK.filter(p=>p.h&&p.key!='1090'&&p.key!='1094');let sel=['1095','1075','1031','1057','1055','1060'];
const scl=()=>{const px=14.6;$('sc').innerHTML=`<div class="fl">${[0,5,10,15,20,25].map(n=>`<div class="ln" style="bottom:${58+n*px}px"><span style="position:relative;top:-17px">${n} cm</span></div>`).join('')}${SZ.filter(p=>sel.includes(p.key)).map(p=>`<div class="it" style="width:${Math.max(112,p.b*px)}px"><img src="pack/${p.id}.webp" alt="${esc(p.n)}" style="height:${p.h*px}px;width:${p.b*px}px"><span>${p.n}<br>${nl(p.h)} cm</span></div>`).join('')}</div>`;
 $('sp').innerHTML=SZ.map(p=>`<button data-k="${p.key}" title="${esc(p.n)}" aria-label="${esc(p.n)}" aria-pressed="${sel.includes(p.key)}"><img src="pack/${p.id}.webp" alt=""></button>`).join('')};
$('sp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;sel=sel.includes(k)?sel.filter(x=>x!=k):[...sel,k];scl();$('sp').querySelector(`[data-k="${k}"]`).focus()};scl();
const cat=i=>{const c=CATS[i];$('ct').innerHTML=`<img src="img/${c[2]}.webp" alt="Productgroep ${c[0]}"><div><h3>${c[0]}</h3><p>Onderdeel van ${c[1]}.</p><p>${c[3]}</p><p><b style="font-weight:500">Kleur.</b> ${c[4]}</p></div>`};
chips($('cc'),CATS.map((c,i)=>[i,c[0]]),0,cat);cat(0);

/* labelbouwer */
$('lf').innerHTML=FLAV.map((f,i)=>`<option value="${i}">${esc(f[0])} (${esc(f[1])})</option>`).join('');$('lf').value=FLAV.findIndex(f=>f[0].startsWith('Vanille,'));
const NV=[['energie','1654 kJ','496 kJ'],['','391 kcal','117 kcal'],['vetten','6.8g','2.0g'],['-verz. vetten','2.9g','0.9g'],['koolhydraten','5.6g','1.7g'],['-suikers','4.0g','1.2g'],['vezels','0.7g','0.2g'],['eiwitten','79g','24g'],['zout','0.37g','0.11g']];
// gridmaten uit het labelgrid in Figma (label 436 × 468)
const GR=[[0,0,436,54,'#8d9196',''],[51,54,335,57,'#8e0001','Primair'],[51,121,335,21,'#21468b',''],[51,152,335,33,'#21468b','Secundair'],[51,195,335,211,'#7d9ac4','Tertiair'],[0,406,436,62,'#8d9196','']];
const lab=()=>{const f=FLAV[+$('lf').value],n=f[0].split(/[,(/]/)[0].trim();$('lab').innerHTML=`<div class="l">${svg('wordmark')}</div><div class="n">${esc($('ln').value)}</div><div class="s" style="background:${f[2]};color:${on(f[2])}"><span><b>${esc(n)}</b> smaak</span><span>${esc($('lw').value)}</span></div><div class="v"><div><b>ingrediënten</b><br>wei-eiwit concentraat (<b>melk</b>)(97%), natuurlijk bourbon vanille aroma, verdikkingsmiddel: xanthaangom; emulgator: zonnebloemlecithine; vanilline, zoetstof: sucralose</div><div><span><b>voedingswaarden</b></span><span><b>per 100g</b></span><span><b>per 30g</b></span>${NV.flat().map(x=>`<span>${x}</span>`).join('')}</div></div><div class="gr">${GR.map(g=>`<i style="left:${g[0]/4.36}%;top:${g[1]/4.68}%;width:${g[2]/4.36}%;height:${g[3]/4.68}%;background:${g[4]}">${g[5]}</i>`).join('')}${[[27,'5,5x'],[116,'x'],[147,'x'],[190,'x'],[437,'6x']].map(u=>`<u style="top:${u[0]/4.68}%">${u[1]}</u>`).join('')}</div>`};
['ln','lw','lf'].forEach(i=>$(i).oninput=lab);lab();
$('lg').onclick=()=>{const o=$('lab').classList.toggle('on');$('lg').textContent=o?'Verberg grid':'Toon grid';$('lg').setAttribute('aria-pressed',o)};

/* prompts */
const pi=()=>$('pi').textContent=PROMPTS.img.replace('a young man drinking from a bottle on a running track',()=>$('ps').value.trim()||'...');$('ps').oninput=pi;pi();$('pl').textContent=PROMPTS.ill;$('px').textContent=PROMPTS.txt;
A('[data-copy]').forEach(b=>b.onclick=()=>copy($(b.dataset.copy).textContent,'Prompt gekopieerd'));

/* zip */
const lib=()=>window.JSZip?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
const ZP={logos:z=>Object.keys(LK).forEach(k=>{z.file(`upfront-${k}-zwart.svg`,lsvg(k,'#121212'));z.file(`upfront-${k}-wit.svg`,lsvg(k,'#FFFFFF'))}),
icons:z=>ICONS.forEach(i=>z.file(`upfront-icoon-${slug(i[1])}.svg`,file(i[0]))),
shapes:z=>SHAPES.forEach((s,i)=>z.file(`upfront-vorm-${i+1}.svg`,file(s))),
colors:z=>{z.file('upfront-kleuren.css',css());z.file('upfront-kleuren.json',cj())},
packs:z=>Promise.all(PACK.filter((p,i,a)=>a.findIndex(x=>x.id==p.id)==i).map(async p=>z.file(`upfront-${slug(p.n)}.png`,await webpPng(`pack/${p.id}.webp`))))};
A('[data-zip]').forEach(b=>b.onclick=async()=>{const k=b.dataset.zip,t=b.textContent;b.disabled=true;b.textContent='Bezig met inpakken';try{await lib();const z=new JSZip;await ZP[k](z);await save(`upfront-${{logos:'logos',icons:'iconen',shapes:'vormen',colors:'kleuren',packs:'packshots'}[k]}.zip`,await z.generateAsync({type:'blob'}))}catch{toast('Inpakken lukt niet, probeer het opnieuw')}b.disabled=false;b.textContent=t});

/* zoeken */
const IX=[...PG.map(p=>({t:p[1],s:'Pagina',x:p[3],h:'#'+p[0]})),...A('.pg section').map(s=>({t:s.querySelector('h2').textContent,s:s.closest('.pg').dataset.t,x:s.textContent.slice(0,1800),h:'#'+s.id})),
...PACK.map(p=>({t:p.n,s:dim(p),x:p.use.join(' ')+' '+p.t+' '+p.m,p:p.key})),...[...SM,...SB].map(c=>({t:c[0],s:'#'+c[1],x:'kleur stadsmarkt '+c[2],c:'#'+c[1]})),...PAL.map(c=>({t:c[0],s:'#'+c[1],x:'kleur '+c[2],c:'#'+c[1]})),...FLAV.map(f=>({t:f[0],s:'Pantone '+f[1],x:'smaak '+f[2],c:f[2]})),...ICONS.map(i=>({t:i[1],s:'Icoon',x:'',h:'#graphics-iconen'}))];
const find=()=>{const q=$('q').value.toLowerCase().trim(),r=!q?IX.slice(0,9):IX.map(i=>{const t=i.t.toLowerCase();return[t.startsWith(q)?0:t.includes(q)?1:(i.s+' '+i.x).toLowerCase().includes(q)?2:9,i]}).filter(a=>a[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,30).map(a=>a[1]);
 $('hits').innerHTML=r.map(i=>`<a href="${i.h||'#'}" data-n="${IX.indexOf(i)}">${i.c?`<i style="background:${i.c}"></i>`:''}${esc(i.t)}<small>${esc(i.s)}</small></a>`).join('')||'<p>Niets gevonden. Probeer een product, smaak, Pantone-nummer of onderwerp.</p>'};
const openF=()=>{$('q').value='';find();$('find').showModal();$('q').focus()};
$('sb').onclick=openF;$('q').oninput=find;$('q').onkeydown=e=>{if(e.key=='Enter')$('hits').querySelector('a')?.click();if(e.key=='ArrowDown'){e.preventDefault();$('hits').querySelector('a')?.focus()}};
$('hits').onkeydown=e=>{const a=document.activeElement;if(e.key=='ArrowDown'){e.preventDefault();a.nextElementSibling?.focus()}if(e.key=='ArrowUp'){e.preventDefault();(a.previousElementSibling||$('q')).focus()}};
$('hits').onclick=e=>{const a=e.target.closest('a');if(!a)return;const i=IX[a.dataset.n];if(i.h){$('find').close();return}e.preventDefault();if(i.c)copy(i.c,i.c+' gekopieerd');else{$('find').close();if(location.hash!='#products-verpakkingen'){location.hash='products-verpakkingen'}setTimeout(()=>openP(i.p),60)}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key=='k'){e.preventDefault();openF()}});
go();
}
