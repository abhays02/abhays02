const $=s=>document.querySelector(s),icon=n=>"assets/icons/"+n+".svg",siteSettings=Promise.resolve({backend:false});
const stops=[
 {year:'2019–2023',name:'Hostsac',initials:'H',title:'The first thing I built was a business.',role:'Founder & Product Developer',body:'A hosting and development agency. Custom websites, Flutter apps, CRM, CMS and SaaS products. From the first build to deployment and support.',x:47,y:81},
 {year:'2021–2025',name:'Chandigarh University',initials:'CU',title:'Computer science. A deeper curiosity.',role:'B.E. CSE · Honours in AI & ML',body:'Studied Computer Science and Engineering with Honours in Artificial Intelligence and Machine Learning at Chandigarh University.',x:26,y:67},
 {year:'2023–2024',name:'Aerwolf',initials:'A',title:'Taking ideas into the air.',role:'Co-founder & Technical Lead',body:'Built flight-control software with GPS and IoT integration, automated agricultural field mapping, and proposed a hydrogen fuel-cell drone platform.',x:18,y:43},
 {year:'2024–2025',name:'Sofly',initials:'S',title:'Making vision work at the edge.',role:'AI Engineer · Chandigarh',body:'Built drone vision systems with 30% faster preprocessing, compressed models for edge devices, and improved RAG chatbot answer accuracy by roughly 25%.',x:36,y:28},
 {year:'AUG–DEC 2025',name:'Aaizel',initials:'Aa',title:'Many languages. Under a second.',role:'AI/ML Associate · MLOps Engineer',body:'Deployed multilingual speech-to-text for Indian regional languages with sub-second results. Automated retraining with MLflow and Kubernetes, served through FastAPI.',x:62,y:29},
 {year:'JAN–MAR 2026',name:'Independent',initials:'AS',title:'From a blank page to a working product.',role:'Software Developer · Contract',body:'Stabilised an edtech platform, built fintech transaction and user-management workflows, and developed a PDF OCR pipeline for tax-planning reports.',x:78,y:48},
 {year:'MAR–JUN 2026',name:'Yosemite MD',initials:'Y',title:'Less waiting. More care.',role:'AI Engineer · Mohali',body:'Built 6× faster claims automation and voice agents. Reduced patient-record load time from 14 seconds to 600ms by removing redundant database round trips.',x:66,y:72}
];
let audioContext,ambience=[],sound=false;
function audio(){return audioContext||(audioContext=new AudioContext())}
function chime(){if(!sound)return;const c=audio();c.resume();const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(660,c.currentTime);o.frequency.exponentialRampToValueAtTime(880,c.currentTime+.09);g.gain.setValueAtTime(.018,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.18);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.2)}
$('#sound-toggle').onclick=()=>{sound=!sound;$('#sound-toggle').setAttribute('aria-pressed',String(sound));$('#sound-toggle').setAttribute('aria-label','Turn sound effects '+(sound?'off':'on'));$('#sound-toggle img').src=icon(sound?'volume-up':'volume-mute');chime()};
const all=s=>Array.from(document.querySelectorAll(s));
const scenes=all('section'),air=$('#air'),atlas=$('.atlas'),route=$('#route');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const mix=(a,b,u)=>a+(b-a)*u;
let unit,portrait,points,lengths,total,frame=-1,current=-1,selected=-1,lastTime=0;
const stopTime=i=>1.6+i*.94;
const nav=all('nav button');
const pins=stops.map((s,i)=>{
 const pin=document.createElement('button');
 pin.className='pin';pin.textContent=i===1?'CU':s.name;
 pin.setAttribute('aria-label',s.name+' '+s.year);
 pin.onclick=()=>go(stopTime(i));atlas.append(pin);return pin;
});
function layout(){
 unit=$('#folio').offsetTop/8.85;
 portrait=matchMedia('(max-aspect-ratio:6/5)').matches;
 points=portrait?[[13,15],[46,20],[65,13],[69,30],[37,32],[14,42],[60,44]]:
 [[47,15],[67,22],[54,34],[75,40],[62,54],[48,67],[73,78]];
 let d='',last;
 lengths=points.map(([x,y],i)=>{
   pins[i].style.left='calc('+x+'% + 1.1em)';pins[i].style.top=y+'%';
   x*=10;y*=10;
   if(!i)d='M'+x+' '+y;
   else{const [a,b]=last;d+=' C'+a+' '+mix(b,y,.75)+' '+x+' '+mix(b,y,.25)+' '+x+' '+y}
   last=[x,y];route.setAttribute('d',d);return route.getTotalLength();
 });
 total=lengths.at(-1);$('#traveled').setAttribute('d',d);
 selected=-1;frame=-1;
}
function entry(i){
 if(i===current)return;
 current=i;
 const s=stops[i];
 $('#entry').innerHTML='<small>'+s.year+'</small><h2>My flight log</h2><h3>'+s.name+'</h3><strong>'+s.role+'</strong><p>'+s.body+'</p>';
 $('#count').textContent=(i+1)+' / '+stops.length;
 pins.forEach((p,j)=>p.classList.toggle('selected',j===i));
}
function go(n){
 window.scrollTo({top:manualOffset(n),behavior:reduced?'instant':'smooth'});
}
all('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
$('#prev').onclick=()=>go(current?stopTime(current-1):0);
$('#next').onclick=()=>go(current<6?stopTime(current+1):8.6);
function layer(i,opacity,scale=1,rotation=0){
 const s=scenes[i];
 s.style.visibility=opacity<.001?'hidden':'visible';
 s.style.opacity=opacity;
 s.inert=i!==selected;
 s.style.pointerEvents=i===selected?'auto':'none';
 if(!reduced)s.firstElementChild.style.transform='scale('+scale+') rotate('+rotation+'deg)';
}
function render(t){
 const map=ease((t-.62)/.89),desk=ease((t-7.56)/.96),about=ease((t-9)/1.1),end=ease((t-10.68)/1.2);
 const active=end>.5?4:about>.5?3:desk>.5?2:map>.5?1:0;
 if(active!==selected){
  selected=active;
  const b=nav[active];
  nav.forEach((el,i)=>el.setAttribute('aria-current',i===active?'page':'false'));
  $('#marker').style.left=b.offsetLeft+b.offsetWidth*.22+'px';
  $('#marker').style.width=b.offsetWidth*.56+'px';
  document.body.classList.toggle('dark',active>=2);
  document.body.classList.toggle('mapped',active===1);
 }
 const lift=ease(t/1.45),dive=ease((t-7.3)/1.35);
 layer(0,map===1?0:1,1+lift*1.35,-lift*4);
 layer(1,desk===1?0:map,1+(1-map)*.65+dive*2,6*(1-map)-dive*9);
 layer(2,about===1?0:desk,1+(1-desk)*.85+about*.48,6*(desk-1));
 layer(3,end===1?0:about,1+end*.5);
 layer(4,end,1+(1-end)*.44);
 $('.intro').style.opacity=1-ease(t/.58);
 $('.loop').style.opacity=1-ease(t/.8);
 const k=Math.max(0,Math.min(6,(t-1.6)/.94)),idx=Math.min(5,Math.floor(k));
 entry(Math.round(k));
 const len=mix(lengths[idx],lengths[idx+1],k-idx);
 $('#traveled').style.strokeDasharray=len+' '+(total+1);
 const point=route.getPointAtLength(len);
 const dx=route.getPointAtLength(Math.min(total,len+6)).x-route.getPointAtLength(Math.max(0,len-6)).x;
 const fly=ease(t/1.6),curve=Math.sin(Math.PI*fly);
 let x=mix(portrait?48:75,point.x/10,fly)+curve*(portrait?25:14);
 let y=mix(portrait?51:26,point.y/10+(portrait?-4:9),fly)-curve*(portrait?6:13);
 const size=mix(1,portrait?.40:.49,fly);
 x=mix(x,85,dive);y=mix(y,-26,dive);
 air.style.visibility=t>=8.6?'hidden':'visible';
 air.style.filter='drop-shadow(0 '+(2+fly*6)+'px '+(3+fly*4)+'px #26150836)';
 air.style.opacity=reduced?1-dive:1;
 air.style.transform='translate3d('+x+'vw,'+y+'vh,0) translate(-50%,-50%) scale('+(size+dive*1.6)+')';
 $('.body').style.transform='rotateZ('+(curve*19+dx*fly*1.2-dive*33)+'deg) rotateX('+(-fly*20)+'deg)';
 $('.ticket').style.transform='translateX('+(-135*(1-map)-dive*140)+'%)';
 atlas.style.opacity=1-dive;
 $('.bench').style.opacity=desk*(1-about);
 $('.board').style.transform='translateY('+(105*(1-about)-100*end)+'%) rotate('+(1-about)*14+'deg)';
 $('.closecopy').style.transform='translateY('+((1-end)*180)+'px)';
 if(reduced)all('.ticket,.board,.closecopy,.body').forEach(e=>e.style.transform='none');
}
function tick(now){
 const target=touring ? directShot() : manualPosition();
 const dt=Math.min(70,now-lastTime);lastTime=now;
 if(target!==frame){
  frame=touring||reduced||frame<0||Math.abs(target-frame)<.0008?target:mix(frame,target,1-Math.exp(-dt/68));
  render(frame);
 }
 if(!reduced&&frame<8.6)air.style.translate='0 '+Math.sin(now*.0027)*5+'px';
 requestAnimationFrame(tick);
}
layout();addEventListener('resize',layout);document.fonts.ready.then(layout);requestAnimationFrame(tick);
let touring=false;
function show(title,body){
 $('#description').innerHTML='<h2>'+title+'</h2><p>'+body+'</p>';$('#info').showModal();
}
$('#player').onclick=()=>{
 show('Speech recognition',stops[4].body);
 const link=document.createElement('button');
 link.textContent='Visit Aaizel on the map';
 link.onclick=()=>{$('#info').close();go(stopTime(4))};
 $('#description').append(link);
};
$('[data-stop]').onclick=()=>show('Aerwolf',stops[2].body);
$('#demo').onclick=()=>$('#repo-index button')?.click();
$('#research').onclick=()=>all('#repo-index button')[1]?.click();
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
});
document.addEventListener('click',e=>{if(e.target.closest('button,a')&&!e.target.closest('#sound-toggle'))chime()});
// Keep the original narration timeline independent of the scrollable portfolio.
const folio=$('#folio'),spreads=all('.spread');
function manualOffset(n){return n*unit+(n>8.85?folio.offsetHeight:0)}
function manualPosition(){
 const y=scrollY,first=folio.offsetTop,last=first+folio.offsetHeight;
 const inside=y>=first-innerHeight*.42 && y<last-innerHeight*.4;
 document.body.classList.toggle('reading',inside);
 if(inside){
  const sectionIndex=spreads.findLastIndex(s=>s.offsetTop<=y-first+innerHeight*.42);
  if(folio.dataset.page!==String(sectionIndex)){
   folio.dataset.page=sectionIndex;
   all('#browse button').forEach((b,i)=>b.setAttribute('aria-pressed',i===sectionIndex));
  }
 }
 if(inside)document.body.classList.remove('dark');
 else if(selected>=2)document.body.classList.add('dark');
 return Math.max(0,Math.min(12,(y-Math.max(0,Math.min(y-first,last-first)))/unit));
}
function visitPanel(i){
 window.scrollTo({top:folio.offsetTop+spreads[i].offsetTop,behavior:reduced?'instant':'smooth'});
}
all('[data-panel]').forEach(b=>b.onclick=()=>visitPanel(+b.dataset.panel));
$('#repoBrowse').onclick=()=>$('#projects').showModal();
const teasers=[
 ['ICR Studios','Review scanned forms','A reviewer can compare each field with its original scan, correct a value and export a draft. The recording uses fictional forms.'],
 ['Grokking Silence','Watch a model learn','Training accuracy can look perfect while a model still fails on new inputs. This experiment tracks both curves in a single run.'],
 ['Support','Route a support ticket','The API classifies an incoming ticket, retrieves relevant knowledge and suggests a next action. Step through the flow with an example.'],
 ['ABTmind','Share project memory','A versioned folder keeps people and AI assistants working from the same project context. Explore how a change travels between tools.']
];
function setupWork(data,openDemo){
 const list=$('#choices'),screen=$('#screen'),caption=$('#caption');
 function chooseProject(i){
  const p=data[i],[title,label,summary]=teasers[i];
  Array.from(list.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  screen.replaceChildren();
  if(p.video){
   const v=document.createElement('video');v.setAttribute('aria-label',label);v.muted=true;v.playsInline=true;v.src=p.video;v.preload='auto';
   if(p.poster)v.poster=p.poster;
   if(!reduced){v.loop=true;v.play().catch(()=>{})}
   const pause=document.createElement('button');
   pause.className='clipToggle';
   const syncClip=()=>{pause.textContent=v.paused?'Play':'Pause';pause.setAttribute('aria-label',pause.textContent+' preview')};
   v.onpause=v.onplay=syncClip;syncClip();
   pause.onclick=()=>{if(v.paused)v.play().catch(()=>{});else v.pause()};
   screen.append(pause);
   screen.append(v);
  }else{
   const flow=i===2?['New support ticket','LLM classification','TF-IDF retrieval','Suggested response']:['Project notes','Shared folder','Version history','Assistant context'];
   screen.innerHTML='<div class="flow">'+flow.map(x=>'<b>'+x+'</b>').join('')+'</div>';
  }
  const view=document.createElement('button');view.textContent=p.video?'Watch demo ▶':'Explore flow';view.onclick=()=>openDemo(p);screen.prepend(view);
  caption.innerHTML='<p>'+summary+'</p><a target="_blank" rel="noopener" href="'+p.url+'">View source</a>';
  if(!reduced)screen.animate([{opacity:.45,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320});
 }
 data.forEach((p,i)=>{
  const b=document.createElement('button');
  b.innerHTML='<b>'+teasers[i][0]+'</b><span>'+teasers[i][1]+'</span><small>'+p.language+'</small>';
  b.onclick=()=>chooseProject(i);list.append(b);
 });
 chooseProject(0);
 new IntersectionObserver(([e])=>{
  const v=screen.querySelector('video');
  if(!v||reduced)return;
  if(e.isIntersecting)v.play().catch(()=>{});else v.pause();
 }).observe(screen);
}
const steps=[
 ['Trace the request','14 s',100,'The patient screen waited for a chain of services to finish loading one record.',['Screen','Services','Database']],
 ['Find the extra calls','14 s',100,'Three redundant round trips went back to the same encrypted table. Each added waiting time.',['Services','3 extra trips','Table']],
 ['Consolidate the query','600 ms',4.286,'I consolidated the calls into a single query path. Even at peak load, the screen opened in under a second.',['Screen','One query','Table']]
];
function traceStep(i){
 const [,latency,width,text,flow]=steps[i];
 $('#latency').textContent=latency;$('.track div').style.width=width+'%';
 $('#diagram').innerHTML=flow.map(label=>'<b>'+label+'</b>').join('');
 $('#explain').textContent=text;
 all('#stages button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
steps.forEach(([name],i)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>traceStep(i);$('#stages').append(b);
});traceStep(0);
const kit=[
 ['Python','ML','Grokking Silence','I used NumPy to follow a model through training and compare memorisation with generalisation.',1],
 ['FastAPI','API','Support','I used FastAPI to expose a ticket triage workflow that combines classification and knowledge retrieval.',2],
 ['React','UI','ICR Studios','Reviewers need the original document beside the editable record. React handles that inspection workflow.',0],
 ['MLflow','ML','Aaizel','I used MLflow to automate model retraining and track experiments alongside deployment work.',-4],
 ['Kubernetes','Ops','Aaizel','I used Kubernetes to run automated retraining workflows alongside FastAPI prediction services.',-4],
 ['Computer vision','Edge','Sofly','I compressed models for edge devices and improved preprocessing speed by 30% for drone vision systems.',-3]
];
function tool(i){
 const [name,,example,copy,link]=kit[i];
 all('#rack button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#toolcard').innerHTML='<small>'+example+'</small><h3>'+name+'</h3><p>'+copy+'</p><button>'+(link>=0?'Explore project':'View career stop')+'</button>';
 $('#toolcard button').onclick=()=>link>=0?all('#repo-index button')[link]?.click():go(stopTime(-link));
}
kit.forEach(([name,category],i)=>{
 const b=document.createElement('button');b.innerHTML='<small>'+category+'</small>'+name;
 b.onclick=()=>tool(i);b.onfocus=()=>tool(i);b.onpointerenter=e=>{if(e.pointerType==='mouse')tool(i)};$('#rack').append(b);
});tool(0);
if(['#work','#builds'].includes(location.hash))requestAnimationFrame(()=>window.scrollTo({top:folio.offsetTop,behavior:'instant'}));
