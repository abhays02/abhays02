const voice=$('#guideAudio'), film=$('#film video'), cinema=$('#cinema');
for(const media of [voice,film]){const url=media.dataset.file; if(url.startsWith("data:"))media.src=url;else fetch(url).then(r=>r.blob()).then(blob=>{media.src=URL.createObjectURL(blob);if(media===voice&&touring)voice.play().catch(playback)}).catch(()=>{media.src=url})}
const shots=[[0,'Takeoff',0],[10.8,'Hostsac',1.6],[17.9,'University',2.54],[23.9,'Aerwolf',3.48],[30.8,'Sofly',4.42],[36.8,'Aaizel',5.36],[43.9,'Independent',6.3],[49.8,'Yosemite MD',7.24],[58.6,'Workshop',8.6],[63,'ICR Studios',8.6],[71.6,'About',10.25],[78.8,'Rooftop',12]];
const script=[
[0,1.95,'Welcome to Mohali.'],[2,4.8,'I’m Mira, your flight guide.'],
[5,6.9,'See that little orange drone?'],[7,10.3,'Let’s follow it through Abhay’s story.'],
[11,12.4,'In 2019,'],[12.45,15.4,'Abhay started a hosting business,'],[15.4,17.55,'building websites for clients.'],
[18,20.6,'At Chandigarh University,'],[20.7,23.7,'he began exploring how machines learn.'],
[24,25.9,'Then came the drones.'],[26,28.1,'He wrote flight controls'],[28.1,30.5,'to help map farmers’ fields.'],
[31,34.5,'Next, he worked on getting vision models'],[34.5,36.6,'small enough to fly on board.'],
[37,38.9,'From sight to sound.'],[39,42,'His team turned speech in Indian languages'],[42,43.9,'into text in under a second.'],
[44,46.7,'He also built software'],[46.7,49.2,'to read tax documents.'],
[50,53,'At Yosemite, he cut the wait for patient records'],[53,57.15,'from 14 seconds to 600 milliseconds.'],
[58,59.8,'Let’s open his notebook.'],[60,62.6,'Here’s a project I love.'],
[63,65.2,'When a scanned form looks wrong,'],[65.3,67.7,'a reviewer can check the original'],[67.7,70.6,'and correct the record before export.'],
[71,73.3,'That’s the thread through his work.'],[73.4,75,'Who’s using it,'],[75,77,'and what slows them down?'],
[78,80.3,'We’re back on the rooftop.'],[80.6,84.6,'What would you like to build with Abhay?']];
const main=$('main'), words=$('#words'), select=$('#chapters');
shots.forEach(([at,name],i)=>select.add(new Option(name,i)));
let line=-1,chapter=0;
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function directShot(){
 const t=voice.currentTime;
 chapter=shots.findLastIndex(s=>s[0]<=t);
 const [at,,pos]=shots[chapter],next=shots[chapter+1]||[88,'',12];
 const duration=next[0]-at,pan=clamp((t-at)/duration);
 const camera=ease(1-(next[0]-t)/(chapter===0?3.6:chapter===7?2.7:1.85));
 const loc=mix(pos,next[2],camera);
 const index=script.findIndex(([start,end])=>t>=start&&t<end);
 if(index!==line){
  line=index; words.replaceChildren();
  if(line>=0)for(const word of script[line][2].split(' ')){
   const span=document.createElement('span');span.textContent=word+' ';words.append(span);
  }
 }
 if(line>=0){
  const [start,end]=script[line];
  const active=Math.floor((t-start)/(end-start)*words.children.length);
  Array.from(words.children).forEach((s,i)=>s.classList.toggle('said',i<=active));
 }
 if(select.selectedIndex!==chapter)select.selectedIndex=chapter;
 $('#seek').value=t;$('#seek').style.setProperty('--progress',t/85*100+'%');
 $('time').textContent=clock(t);
 const reveal=ease((t-61)/1.4)*(1-ease((t-70)/1.2));
 $('#film').style.opacity=reveal;
 if(reveal>0){
   if(film.readyState===0 && film.networkState!==2)film.load();
   if(film.readyState>=1&&Math.abs(film.currentTime-(t-61)*1.47)>.12)film.currentTime=(t-61)*1.47;
 }
 if(!reduced){
  const fly=1-ease((t-1)/3.7);
  const glow=Math.max(fly*.52,Math.exp(-((t-9.4)**2)/.68)*.85,Math.exp(-((t-57.25)**2)/.42)*.7);
  $('#haze').style.opacity=glow;
  $('#haze').style.transform='scale('+(1+3*(t%10)/10)+')';
  main.style.transformOrigin=loc<1?'68% 38%':loc<8?'50% 48%':loc<10?'30% 44%':'50% 50%';
  main.style.scale=1+fly*.52+Math.sin(Math.PI*pan)*.035+reveal*.32;
  $('#film').style.transform='scale('+(0.82+reveal*.18)+')';
  $('#orb').style.scale=line<0?1:1+.14*Math.sin(t*16)+.08*Math.cos(t*23);
 }
 return loc;
}
function toggle(){
 if(voice.paused)voice.play().catch(()=>{words.textContent='Press play to start the narration.'});
 else voice.pause();
}
function playback(){
 $('#play').textContent=voice.paused?'▶':'Ⅱ';
 $('#play').setAttribute('aria-label',voice.paused?'Play tour':'Pause tour');
}
voice.onpause=voice.onplay=playback;
function exitTour(finish=false){
 if(!touring)return;
 const position=finish?12:frame;
 touring=false;voice.pause();cinema.hidden=true;
 document.body.classList.remove('touring');
 main.inert=false;main.style.scale='';main.style.transformOrigin='';
 window.scrollTo({top:manualOffset(position),behavior:'instant'});
 $('#tour').focus({preventScroll:true});
}
voice.onended=()=>exitTour(true);
$('#tour').onclick=()=>{
 touring=true;cinema.hidden=false;document.body.classList.add('touring');
 main.inert=true;voice.currentTime=0;frame=-1;
 $('#play').focus({preventScroll:true});toggle();
};
$('#play').onclick=toggle;$('#leave').onclick=()=>exitTour();
function jump(i){voice.currentTime=shots[Math.max(0,Math.min(i,shots.length-1))][0]}
$('#back').onclick=()=>jump(chapter-1);
$('#forward').onclick=()=>chapter===shots.length-1?exitTour(true):jump(chapter+1);
select.onchange=()=>jump(select.selectedIndex);
$('#seek').oninput=e=>{voice.currentTime=Number(e.target.value)};
$('#mute').onclick=()=>{
 voice.muted=!voice.muted;
 $('#mute img').src=icon(voice.muted?'volume-mute':'volume-up');
 $('#mute').setAttribute('aria-label',voice.muted?'Unmute guide':'Mute guide');
};
$('#cc').onclick=()=>{words.hidden=!words.hidden;$('#cc').setAttribute('aria-pressed',!words.hidden)};
document.addEventListener('keydown',e=>{
 if(!touring)return;
 if(e.key==='Escape')exitTour();
 if(e.target.matches('select,input,button'))return;
 if(e.code==='Space'){e.preventDefault();toggle()}
});
document.addEventListener('visibilitychange',()=>{if(touring&&document.hidden)voice.pause()});
