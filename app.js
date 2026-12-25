'use strict';
const $ = (s, parent = document) => parent.querySelector(s);
const $$ = (s, parent = document) => [...parent.querySelectorAll(s)];
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const routeFor = id => '#destinasi/' + id;
const getPlace = id => destinations.find(d => d.id === id);
const dims = id => id === 'raja-ampat' ? [1816, 866] : [1774, 887];
const imageOf = (d, opts = '') => {
  const [w, h] = dims(d.id);
  return '<img src="assets/' + d.id + '.webp" width="' + w + '" height="' + h + '" alt="' + esc(d.alt) + '" draggable="false" decoding="async"' + opts + '>';
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'loka.trips.v1';
let saved = new Set(), trips = {}, current = 0, route = '', draft, toastTimer, locationAnim;
let memoryOnly = false;
try {
  const state = JSON.parse(localStorage.getItem(key) || '{}');
  saved = new Set((state.saved || []).filter(getPlace));
  for (const d of destinations) {
    const entry = state.trips?.[d.id];
    if (entry && [3,4,5].includes(entry.duration) && Array.isArray(entry.days) && entry.days.length === 5 && entry.days.every(x => typeof x === 'string')) {
      trips[d.id] = entry;
    }
  }
} catch { memoryOnly = true; }
function notice(message) {
  const box = $('.toast');
  clearTimeout(toastTimer);
  box.textContent = message;
  box.classList.add('visible');
  toastTimer = setTimeout(() => box.classList.remove('visible'),3300);
}
function persist(message) {
  try {
    localStorage.setItem(key,JSON.stringify({saved:[...saved],trips}));
    memoryOnly = false;
  } catch { memoryOnly = true; }
  notice(memoryOnly ? 'Penyimpanan diblokir. Perubahan hanya berlaku sampai halaman ditutup.' : message);
}
function savedButton(d) {
  const on = saved.has(d.id);
  return `<button type="button" class="bookmark round" data-save="${d.id}" aria-pressed="${on}" aria-label="${on?'Hapus dari simpanan':'Simpan'} ${d.name}" title="${on?'Hapus dari simpanan':'Simpan destinasi'}">${icon('bookmark')}</button>`;
}

// Broad contour lines, like a relief map printed in white.
function contours() {
  const group = $('#curves');
  for (let i=-8;i<21;i++) {
    const x= i * 104;
    const line = document.createElementNS('http://www.w3.org/2000/svg','path');
    const bend = 57*Math.sin(i*.83);
    line.setAttribute('d',`M ${x+440} -110 C ${x+245+bend} 292 ${x-42+bend} 270 ${x-71} 584 S ${x-128} 870 ${x-181} 1100`);
    line.setAttribute('opacity',String(.58+.29*Math.cos(i*1.43)));
    line.setAttribute('vector-effect','non-scaling-stroke');
    group.append(line);
  }
}
contours();
const portal=$('.portal');
const pictures=$('#pictures');
destinations.slice(1).forEach(d => {
  pictures.insertAdjacentHTML('beforeend',`<div class="scene" data-id="${d.id}">${imageOf(d)}</div>`);
});
const scenes=$$('.scene');
const water=document.createElement('canvas');
water.className='water';
water.setAttribute('aria-hidden','true');
const ctx=water.getContext('2d');
let visible=false, frame=0, last=0, particles=[];
function resetWater() {
  cancelAnimationFrame(frame);
  frame=0;
  const d=destinations[current];
  const scene=scenes[current];
  const scale=Math.min(window.devicePixelRatio||1,1.6);
  water.width=Math.round(portal.clientWidth*scale);
  water.height=Math.round(portal.clientHeight*scale);
  scene.append(water);
  if (!visible || document.hidden || reduced.matches || !ctx || !water.width) return;
  const aspect = current===0 ? 1816/866 : 2;
  const w=Math.max(water.width,water.height*aspect), h=w/aspect;
  particles=d.water.flatMap(([cx,cy,r,len],index)=> Array.from({length:index?22:68},()=>({
    x:w*(cx+(Math.random()*2-1)*r)+(water.width-w)/2,
    y:h*cy+(water.height-h)/2,
    length:h*len*(.7+Math.random()*.6),
    vel:.47+Math.random()*.48, phase:Math.random(), size:(.65+Math.random()*1.6)*scale
  })));
  frame=requestAnimationFrame(flow);
}
function flow(time) {
  frame=requestAnimationFrame(flow);
  if(time-last<32)return;
  last=time;
  ctx.clearRect(0,0,water.width,water.height);
  ctx.fillStyle='white';
  for (const p of particles) {
    const t=(time*.001*p.vel+p.phase)%1;
    const y=p.y+p.length*t*t;
    ctx.globalAlpha=.29*Math.sin(t*Math.PI);
    ctx.fillRect(p.x+Math.sin(15*t+p.phase*7)*1.5*(water.width/Math.max(portal.clientWidth,1)),y,p.size,1+p.length*.15*t);
  }
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resetWater()}).observe(portal);
new ResizeObserver(resetWater).observe(portal);
reduced.addEventListener('change',resetWater);
document.addEventListener('visibilitychange',resetWater);
function showPlace(index) {
  current=(index+destinations.length)%destinations.length;
  const d=destinations[current];
  scenes.forEach((scene,i)=>scene.classList.toggle('active',i===current));
  ['#location','#open-scene','#start'].forEach(s => $(s).href=routeFor(d.id));
  $('#open-scene').setAttribute('aria-label','Jelajahi '+d.name+' ('+(current+1)+' dari '+destinations.length+')');
  $('#location span').textContent=d.name+', '+d.region;
  if (!reduced.matches) {
    locationAnim?.cancel();
    locationAnim = $('#location').animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:440,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  resetWater();
}
$('.next').onclick=()=>showPlace(current+1);
$('.previous').onclick=()=>showPlace(current-1);
portal.onpointermove=e=>{
  if (e.pointerType!=='mouse'||reduced.matches)return;
  const rect=portal.getBoundingClientRect();
  pictures.style.setProperty('--dx',((e.clientX-rect.x)/rect.width-.5)*-2+'%');
  pictures.style.setProperty('--dy',((e.clientY-rect.y)/rect.height-.5)*-2+'%');
};
portal.onpointerleave=()=>{pictures.style.removeProperty('--dx');pictures.style.removeProperty('--dy')};
let fromX=null,swiped=false;
const sceneLink=$('#open-scene');
sceneLink.onpointerdown=e=>{
  if(e.isPrimary){fromX=e.clientX;swiped=false;sceneLink.setPointerCapture(e.pointerId)}
};
sceneLink.onpointerup=e=>{
  if(fromX!==null && Math.abs(e.clientX-fromX)>36){
    swiped=true;
    showPlace(current+(fromX>e.clientX?1:-1));
  }
  fromX=null;
};
sceneLink.onpointercancel=()=>{fromX=null;swiped=false};
sceneLink.onclick=e=>{if(swiped && e.detail)e.preventDefault();swiped=false};
const music=$('#music');
$('#sound').onclick=async()=>{
  if(!music.paused){music.pause();return}
  try { await music.play(); } catch { notice('Musik belum dapat diputar. Coba lagi setelah halaman dimuat.'); }
};
function audioState(){
  $('#sound').setAttribute('aria-pressed',String(!music.paused));
  $('#sound').setAttribute('aria-label',music.paused?'Putar musik latar':'Jeda musik latar');
  $('#sound-label').textContent=music.paused?'Suara mati':'Suara aktif';
}
music.onplaying=music.onpause=audioState;
function menu(open){
  $('.topbar').classList.toggle('menu-open',open);
  $('#menu-button').setAttribute('aria-expanded',open);
  $('#menu-button').setAttribute('aria-label',open?'Tutup menu':'Buka menu');
  $('#menu-button use').setAttribute('href',open?'#close':'#menu');
}
$('#menu-button').onclick=()=>{
  const opening=!$('.menu-open');
  menu(opening);
  if(opening) $('#nav a').focus();
};
$('.topbar').addEventListener('focusout', e=>{
  if(!$('.menu-open') || !e.relatedTarget)return;
  if(!$('#nav').contains(e.relatedTarget) && !$('#menu-button').contains(e.relatedTarget)) menu(false);
});
$('.skip').onclick=e=>{
  e.preventDefault();
  menu(false);
  $('#konten').focus({preventScroll:true});
  $('#konten').scrollIntoView({block:'start'});
};

document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('.menu-open')){menu(false);$('#menu-button').focus()}
  if(route==='beranda'&&!$('.menu-open')&&window.scrollY<portal.offsetHeight && !e.altKey&&!e.metaKey&&!e.ctrlKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
    if(e.key==='ArrowLeft')showPlace(current-1);
    if(e.key==='ArrowRight')showPlace(current+1);
  }
});
function listOfPlaces(items) {
  return items.map(d=>`
    <article class="place">
      <a href="${routeFor(d.id)}" class="place-link">
        <figure>${imageOf(d)}</figure>
        <div><h3>${d.name}</h3><p>${d.summary}</p></div>
      </a>
      ${savedButton(d)}
    </article>`).join('');
}
function catalog(){
  const tag=route==='beranda'?'h2':'h1';
  $('#destinasi').innerHTML=`
    <div class="line-title"><${tag}>Destinasi</${tag}></div>
    <div class="list">${listOfPlaces(destinations)}</div>
  `;
}
function detail(d){
  $('#destinasi').innerHTML=`
    <a class="back" href="#destinasi">${icon('left')}Semua destinasi</a>
    <div class="feature">
      <div>
        <h1>${d.name}</h1>
        <p class="lead">${d.intro}</p>
        <div class="actions"><a class="primary" href="#rencana/${d.id}">${icon('calendar')}Susun perjalanan</a>${savedButton(d)}</div>
      </div>
      <figure>${imageOf(d,' fetchpriority="high"')}<figcaption>Ilustrasi fantasi &middot; ${d.name}, ${d.region}</figcaption></figure>
    </div>
    <div class="story">
      <div><h3>Menjelajahi ${d.name}</h3><p>${d.access}</p><a class="info-link" href="${d.source}" target="_blank" rel="noopener noreferrer">Panduan Indonesia Travel</a></div>
      <div class="highlights">${d.places.map(([place,desc])=>`<article><h3>${place}</h3><p>${desc}</p>
        <a class="info-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place+', '+d.name+', Indonesia')}" target="_blank" rel="noopener noreferrer">${icon('map')}Lihat peta</a></article>`).join('')}</div>
    </div>`;
}
function listSaved(){
  const plans=destinations.filter(d=>trips[d.id]);
  const places=destinations.filter(d=>saved.has(d.id));
  $('#tersimpan').innerHTML=`
    <h1>Tersimpan</h1>
    <p class="lead">Rencana dan destinasi favoritmu tersimpan di peramban ini.</p>
    <div class="saved-section"><h3>Rencana perjalanan</h3>
    ${plans.length?plans.map(d=>`<article class="saved-trip">
      <a href="#rencana/${d.id}">${icon('calendar')}<div><b>${d.name}</b><p>${trips[d.id].duration} hari · ${dateText(trips[d.id].date,0)||'Tanggal fleksibel'}</p></div></a>
      <button class="round" data-remove="${d.id}" aria-label="Hapus rencana ${d.name}">${icon('trash')}</button></article>`).join(''):
      '<p>Belum ada rencana. Pilih tanggal dan atur kegiatan untuk setiap hari.</p><a class="primary" href="#rencana">Buat rencana</a>'}
    </div>
    <div class="saved-section"><h3>Destinasi favorit</h3>
    ${places.length?listOfPlaces(places):'<p>Simpan destinasi dengan mengetuk ikon penanda di samping namanya.</p><a href="#destinasi" class="secondary">Pilih destinasi</a>'}</div>`;
}

const scratch={};
function dateText(value,offset){
  if(!value)return '';
  const date=new Date(value+'T12:00:00');
  if(Number.isNaN(date.getTime()))return '';
  date.setDate(date.getDate()+offset);
  return date.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
}
function indices(){return [...Array(draft.duration-1).keys(),4]}
function dayTitle(i){
  const stamp=dateText(draft.date,i);
  return 'Hari '+(i+1)+(stamp?' · '+stamp:'');
}
function daysUI(){
  $('#days').innerHTML=indices().map((n,i)=>`
    <div class="day">
      <label for="day-${n}">${dayTitle(i)}</label>
      <textarea id="day-${n}" data-index="${n}" rows="3" maxlength="1200" placeholder="Tulis kegiatanmu di sini…">${esc(draft.days[n])}</textarea>
    </div>`).join('');
  $$('textarea',$('#days')).forEach(area=>{area.style.height='auto';area.style.height=(area.scrollHeight+4)+'px'});
}
function markEdited(){
  $('#save-trip').innerHTML=icon('bookmark')+'Simpan rencana';
  $('#plan-status').textContent='Perubahan belum disimpan.';
}
function plan(d){
  if(!scratch[d.id]){
    const previous=trips[d.id];
    scratch[d.id]=previous?{...previous,days:[...previous.days]}:{duration:d.id==='raja-ampat'?4:3,date:'',days:[...d.days]};
  }
  draft=scratch[d.id];
  const same=JSON.stringify(trips[d.id])===JSON.stringify(draft);
  $('#rencana').innerHTML=`
    <h1>Rencana perjalanan</h1>
    <div class="planner">
      <div class="options">
        <figure>${imageOf(d)}</figure>
        <label for="destination">Destinasi</label>
        <div class="choice"><select id="destination">${destinations.map(p=>`<option value="${p.id}" ${d.id===p.id?'selected':''}>${p.name}</option>`).join('')}</select></div>
        <label for="departure">Tanggal berangkat <span>(opsional)</span></label>
        <input id="departure" type="date" value="${esc(draft.date)}" max="9999-12-25">
        <fieldset>
          <legend>Durasi</legend>
          <div class="tabs">${[3,4,5].map(t=>`<button type="button" data-length="${t}" aria-pressed="${t===draft.duration}">${t} hari</button>`).join('')}</div>
        </fieldset>
        <a class="info-link" href="${routeFor(d.id)}">Tentang ${d.name}</a>
      </div>
      <div class="daily">
        <h3>Rute harian di ${d.name}</h3>
        <p>Ketuk teks untuk mengubah kegiatan. Rute ini hanya contoh. Periksa jadwal dan akses setempat sebelum berangkat.</p>
        <div id="days"></div>
        <div class="actions">
          <button id="save-trip" type="button" class="primary">${same?icon('check')+'Tersimpan':icon('bookmark')+'Simpan rencana'}</button>
          <button id="export" type="button" class="secondary">${icon('file')}Unduh .txt</button>
        </div>
        <p id="plan-status" aria-live="polite">${same?'Rencana tersimpan di peramban ini.':'Satu rencana per destinasi bisa disimpan di peramban ini.'}</p>
      </div>
    </div>`;
  daysUI();
  $('#destination').onchange=e=>{location.hash='rencana/'+e.target.value};
  $('#departure').oninput=e=>{
    draft.date=e.target.value;
    $$('#days label').forEach((label,i)=>label.textContent=dayTitle(i));
    markEdited();
  };
  $$('[data-length]').forEach(b=>b.onclick=()=>{
    if(draft.duration===+b.dataset.length)return;
    draft.duration=+b.dataset.length;
    $$('[data-length]').forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
    daysUI();
    markEdited();
  });
  $('#days').oninput=e=>{
    draft.days[+e.target.dataset.index]=e.target.value;
    e.target.style.height='auto';
    e.target.style.height=e.target.scrollHeight+4+'px';
    markEdited();
  };
  const valid=()=>{
    if(!$('#departure').reportValidity())return false;
    for(const el of $$('#days textarea')){
      if(!el.value.trim()){el.focus();notice('Isi kegiatan atau tulis “Hari bebas”.');return false}
    }
    return true;
  };
  $('#save-trip').onclick=()=>{
    if(!valid())return;
    trips[d.id]={...draft,days:[...draft.days]};
    persist('Rencana '+d.name+' tersimpan.');
    $('#save-trip').innerHTML=icon('check')+'Tersimpan';
    $('#plan-status').innerHTML=memoryOnly?'Sesi sementara. Unduh rencanamu sebelum menutup halaman.':'Buka <a href="#tersimpan">Tersimpan</a> untuk melihat rencana perjalananmu.';
  };
  $('#export').onclick=()=>{
    if(!valid())return;
    const file=['LOKA — '+d.name+' · '+draft.duration+' hari',...indices().map((i,n)=>dayTitle(n)+'\n'+draft.days[i].trim()),'Catatan perjalanan\n'+d.access,'Referensi\n'+d.source].join('\n\n');
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([file],{type:'text/plain;charset=utf-8'}));
    link.download='LOKA-'+d.id+'-'+draft.duration+'-hari.txt';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  };
}
function render(initial=false){
  const [section,id]=location.hash.slice(1).split('/');
  const d=getPlace(id);
  const previous=route;
  route=['rencana','destinasi','tersimpan'].includes(section)?section:'beranda';
  if(d&&(route==='rencana'||route==='destinasi'))showPlace(destinations.indexOf(d));
  menu(false);
  $$('[data-view]').forEach(a=>{
    if(a.dataset.view===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  $$('main > section').forEach(s=>s.hidden=s.id!==route && !(route==='beranda'&&s.id==='destinasi'));
  if(route==='beranda' || (route==='destinasi'&&!d))catalog();
  else if(route==='destinasi')detail(d);
  else if(route==='tersimpan')listSaved();
  else plan(d||destinations[current]);
  const label={beranda:'Jelajah Nusantara',destinasi:d?.name||'Destinasi',rencana:'Rencana perjalanan',tersimpan:'Tersimpan'}[route];
  document.title='LOKA — '+label;
  if(!initial){
    window.scrollTo({top:0,behavior:'instant'});
    if(previous==='rencana'&&route==='rencana')$('#destination').focus({preventScroll:true});
    else $('#konten').focus({preventScroll:true});
    if(!reduced.matches && route!=='beranda')$('#'+route).animate([{opacity:.3,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.16,1,.3,1)'});
  } else if(route!=='beranda') {
    window.scrollTo({top:0,behavior:'instant'});
    requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}));
  }
  resetWater();
}
document.addEventListener('click',e=>{
  const anchor=e.target.closest('a');
  if(!e.target.closest('.topbar') || anchor)menu(false);
  if(anchor && !e.defaultPrevented && anchor.hash===location.hash && anchor.getAttribute('href').startsWith('#') && !e.metaKey && !e.ctrlKey){
    e.preventDefault();render();
  }
  const button=e.target.closest('[data-save]');
  if(button){
    const d=getPlace(button.dataset.save);
    if(saved.has(d.id))saved.delete(d.id);else saved.add(d.id);
    persist(d.name+(saved.has(d.id)?' disimpan ke favorit.':' dihapus dari favorit.'));
    if(route==='tersimpan'){listSaved();return}
    button.setAttribute('aria-pressed',saved.has(d.id));
    button.title=saved.has(d.id)?'Hapus dari simpanan':'Simpan destinasi';
    button.setAttribute('aria-label',button.title+' '+d.name);
  }
  const remove=e.target.closest('[data-remove]');
  if(remove){
    const id=remove.dataset.remove;
    const confirm=$('#confirm');
    $('p',confirm).textContent='Rencana perjalanan ke '+getPlace(id).name+' akan dihapus dari peramban ini.';
    confirm.returnValue='';
    confirm.onclose=()=>{
      if(confirm.returnValue!=='ok')return;
      delete trips[id];delete scratch[id];
      persist('Rencana dihapus.');listSaved();
    };
    confirm.showModal();
  }
});
if('scrollRestoration' in history) history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>render());
render(true);

