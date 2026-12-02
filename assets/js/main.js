(()=>{
const C=window.MK_CONFIG||{},$=s=>document.querySelector(s);
const t=$('.toggle'),m=$('.menu');
if(t){t.onclick=()=>{const o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){t.click();t.focus()}})}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
document.querySelectorAll('[data-social]').forEach(u=>Object.entries(C.social||{}).forEach(([n,url])=>{
 const li=el('li');if(url){const a=el('a',n);a.href=url;a.rel='noopener';a.target='_blank';li.append(a)}else li.append(el('span',n+' (link to be added)','ph'));u.append(li)}));
document.querySelectorAll('[data-email]').forEach(s=>{if(C.email){const a=el('a',C.email,'link');a.href='mailto:'+C.email;s.replaceChildren(a)}});
const P=window.MK_PROJECTS||[],names={writing:'Writing',video:'AI video ads',web:'Website design'};
const art=c=>{const tpl=document.getElementById('art-'+c);return tpl?tpl.content.cloneNode(true):el('span')};
const picture=p=>{if(!p.image)return art(p.category);const i=el('img');i.src=p.image;i.alt=p.title+' preview';i.loading='lazy';return i};
const g=$('#gallery');
if(g){const featured=g.dataset.featured!==undefined;
 const draw=f=>{g.replaceChildren();P.filter(p=>f==='all'||p.category===f).filter((p,i,a)=>!featured||a.findIndex(q=>q.category===p.category)===i).forEach((p,i)=>{
  const a=el('a','','tile'+(!featured&&(i%4===0||i%4===3)?' wide':''));a.href='project.html?id='+encodeURIComponent(p.id);
  const fr=el('div','','frame');fr.append(picture(p));a.append(fr,el('h3',p.title),el('small',names[p.category]),el('span',p.status,'status'));g.append(a)})};
 const btns=[...document.querySelectorAll('[data-filter]')];
 const set=f=>{btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===f));draw(f)};
 btns.forEach(b=>b.onclick=()=>set(b.dataset.filter));
 const h=location.hash.slice(1);set(names[h]?h:'all')}
const d=$('#project');
if(d){const p=P.find(x=>x.id===new URLSearchParams(location.search).get('id'));
 if(!p){$('#p-title').textContent='Project not found';$('#p-desc').textContent='This project may have been renamed or removed. Choose another from the portfolio.';d.hidden=true}
 else{document.title=p.title+' | MK Digital Atelier';$('#p-title').textContent=p.title;$('#p-desc').textContent=p.description;
  $('#p-cat').textContent=names[p.category];$('#p-status').textContent=p.status;$('#p-tools').textContent=p.tools;
  const box=$('#p-media');if(p.video){const v=el('video');v.src=p.video;v.controls=true;v.playsInline=true;v.preload='metadata';if(p.image)v.poster=p.image;box.append(v)}
  else{box.append(picture(p))}
  if(p.link){const a=el('a','Open the full project','btn');a.href=p.link;a.target='_blank';a.rel='noopener';$('#p-link').append(a)}}}
const form=$('#inquiry');
if(form){const msg=$('#form-msg'),want=new URLSearchParams(location.search).get('service');
 if(want&&[...form.service.options].some(o=>o.value===want))form.service.value=want;
 form.onsubmit=async e=>{e.preventDefault();const data=new FormData(form);
  if(C.formEndpoint){msg.textContent='Sending your inquiry…';const b=form.querySelector('button');b.disabled=true;
   try{const r=await fetch(C.formEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!r.ok)throw 0;form.reset();msg.textContent='Your inquiry has been sent.'}
   catch(_){msg.textContent='Your inquiry was not sent. Check your connection and try again, or use the email address on this page.'}b.disabled=false}
  else if(C.email){location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Project inquiry: '+data.get('service'))+'&body='+encodeURIComponent([...data].map(([k,v])=>k+': '+v).join('\n'));
   msg.textContent='Your email app should open with the inquiry filled in. Press send there to deliver it.'}
  else msg.textContent='This form is not connected yet, so your inquiry has not been sent.'}}
})();
