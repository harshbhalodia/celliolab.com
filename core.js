'use strict';
const $ = (q,root=document)=>root.querySelector(q);
const $$ = (q,root=document)=>Array.from(root.querySelectorAll(q));
const paths = {
 arrow:'M4 12h16m-7-7 7 7-7 7', external:'M5 19 19 5M6 5h13v13',down:'m6 9 6 6 6-6',
 plus:'M12 5v14M5 12h14', minus:'M5 12h14', close:'M5 5l14 14M5 19 19 5',
 bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
 menu:'M3 7h18M3 16h18', search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 mail:'M2 5h20v14H2zM2 5l10 8L22 5',back:'M20 12H4m7-7-7 7 7 7'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
const fillIcons=()=>$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const item=id=>products.find(p=>p.id===id);
const pic=(p,c)=>'assets/'+(p.img||(p.colours?'reel-'+(c??p.colours[0]):p.id)+'.webp');
const spec=p=>p.spec||'1.75 mm · 1 kg';
const url=(id,c)=>site.store+'?product='+id+(c==null?'':'&colour='+c);
const swatch=(c,active)=>'<button type="button" title="'+colours[c][0]+'" aria-label="'+colours[c][0]+'" data-colour="'+c+'" class="swatch" style="--tone:'+colours[c][1]+'" aria-pressed="'+(c===active)+'"></button>';
const contact=(subject,body='')=>'mailto:'+site.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
const money=(v,unit='CAD')=>new Intl.NumberFormat(unit==='INR'?'en-IN':'en-CA',{style:'currency',currency:unit,currencyDisplay:'narrowSymbol',maximumFractionDigits:2}).format(v*site.rates[unit]);
function card(p,inStore=false,c=p.colours?.[0],unit='CAD'){
 const link=inStore?'?product='+p.id:url(p.id,c);
 return `<article class="card" data-id="${p.id}">
 <a class="shot ${p.colours?'spool':''}" href="${link}" aria-label="View ${p.name}"><img loading="lazy" alt="${p.name} ${colours[c]?.[0]||''}" src="${pic(p,c)}"><span class="tag">${p.tag}</span><span class="round">${icon(inStore?'plus':'external')}</span></a>
 <div class="cardline"><a href="${link}">${p.name}</a>${inStore?'<strong>'+money(p.price,unit)+'</strong>':''}</div>
 <div class="muted">${spec(p)}</div>
 ${p.colours?'<div class="swatches">'+p.colours.map(n=>swatch(n,c)).join('')+'</div>':''}</article>`;
}
function bindCards(grid,open){
 grid.onclick=e=>{
  const node=e.target.closest('.card');if(!node)return;
  const p=item(node.dataset.id),b=e.target.closest('button');
  if(b){
   const c=+b.dataset.colour;
   $$('.swatch',node).forEach(s=>s.setAttribute('aria-pressed',s===b));
   $('img',node).src=pic(p,c);$('img',node).alt=p.name+' '+colours[c][0];
   $$('a',node).forEach(a=>a.href=open?'?product='+p.id+'&colour='+c:url(p.id,c));
  }else if(open&&e.target.closest('a')&&!e.ctrlKey&&!e.metaKey){
   e.preventDefault(); open(p,+$('.swatch[aria-pressed=true]',node)?.dataset.colour);
  }
 };
}
$$('[data-store]').forEach(a=>a.href=site.store+a.dataset.store);
$$('[data-lab]').forEach(a=>a.href=site.lab+a.dataset.lab);
$$('[data-contact]').forEach(a=>{a.href=contact(a.dataset.contact);if(!a.textContent.trim())a.textContent=site.email});
fillIcons();
const toggle=$('#menu'),links=$('nav');
function menu(on){links.classList.toggle('show',on);toggle.setAttribute('aria-expanded',on);toggle.innerHTML=icon(on?'close':'menu')}
toggle.onclick=()=>menu(!links.classList.contains('show'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
