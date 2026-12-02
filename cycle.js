/* V1.5 · Local calendar and fictional celestial cycle. */
window.SanctumCycle=(()=>{
  const $=s=>document.querySelector(s), key='myrmyl_cycle_preferences_v15';
  const phases={dark:{name:'태초의 어둠',desc:'아직 이름 붙지 않은 가능성의 근원',start:0,angle:45,color:'197,176,255',speed:.65},dawn:{name:'태초의 여명',desc:'새로운 가능성이 깨어나는 시간',start:6,angle:135,color:'255,213,168',speed:.9},light:{name:'창조의 빛',desc:'지혜와 인식이 확장되는 시간',start:12,angle:225,color:'187,225,255',speed:1.2},twilight:{name:'황혼의 공명',desc:'기억과 감사가 별이 되는 시간',start:18,angle:315,color:'255,176,140',speed:.8}};
  const seasons={spring:['창조의 계절','연보랏빛 꽃잎이 새로운 시작을 상징합니다.'],summer:['생명의 계절','푸른빛 잎과 생명의 파동이 가지 사이를 흐릅니다.'],autumn:['기억의 계절','황금빛 열매와 낙엽이 기억을 감쌉니다.'],winter:['영원의 계절','은백색 별과 서리가 고요한 근원을 비춥니다.']};
  const events={none:['고요한 순환','오늘은 특별한 현상 없이 신전의 시간이 흐릅니다.'],eclipse:['태초의 일식','빛의 고리 안에 태초의 어둠이 현현합니다.'],meteors:['영원의 별비','별의 흔적이 신전의 하늘을 지나갑니다.'],alignment:['차원의 정렬','여러 차원의 고리가 하나의 축에 맞닿습니다.'],bloom:['세계수의 대개화','무수한 빛의 꽃이 세계수의 가지를 비춥니다.']};
  const pad=n=>String(n).padStart(2,'0');
  function dateKey(d){return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  // Month/day is stable between years; leap day gets its own reading without displacing March onward.
  function dayIndex(d){const m=d.getMonth(),day=d.getDate();if(m===1&&day===29)return 58;return Math.round((Date.UTC(2001,m,day)-Date.UTC(2001,0,1))/86400000);}
  function autoPhase(d){return ['dark','dawn','light','twilight'][Math.floor(d.getHours()/6)];}
  function autoSeason(d){return ['winter','spring','summer','autumn'][Math.floor(((d.getMonth()+1)%12)/3)];}
  function autoEvent(d){const day=dayIndex(d)+1;if(day%41===0)return 'eclipse';if(day%29===0)return 'meteors';if(day%53===0)return 'alignment';if(day%37===0)return 'bloom';return 'none';}
  function readingAt(d){if(d.getMonth()===1&&d.getDate()===29)return {dayKey:dateKey(d),theme:'영원',text:'달력에 한 날이 더해졌듯, 삶에도 예상하지 못했던 여백이 생길 수 있다.',reflection:'오늘의 여백을 무엇에 쓰고 싶은가?'};return {dayKey:dateKey(d),...window.MyrRevelations[dayIndex(d)]};}
  function readPrefs(){try{const raw=JSON.parse(localStorage.getItem(key)||'{}');return {phase:Object.hasOwn(phases,raw.phase)?raw.phase:'auto',season:Object.hasOwn(seasons,raw.season)?raw.season:'auto',event:Object.hasOwn(events,raw.event)?raw.event:'auto'};}catch{return {phase:'auto',season:'auto',event:'auto'};}}
  let prefs=readPrefs(), activePhase='', activeSeason='', activeEvent='', currentReading=null, callbacks=null, timer=null;
  function store(){try{localStorage.setItem(key,JSON.stringify(prefs));}catch{}}
  function makeSky(event){const sky=$('#celestial-sky');sky.replaceChildren();if(event==='none')return;const add=(cls,n)=>{for(let i=0;i<n;i++){const el=document.createElement('i');el.className=cls;el.style.setProperty('--i',i);el.style.setProperty('--left',`${(i*47.7+12)%100}%`);el.style.setProperty('--top',`${(i*31.9+7)%80}%`);el.style.setProperty('--delay',`${-(i%9)*.8}s`);sky.append(el);}};if(event==='eclipse')add('eclipse-disc',1);else if(event==='meteors')add('meteor',18);else if(event==='alignment')add('alignment-ring',5);else add('bloom-star',36);}
  function makeSeason(season,event){const sky=$('#season-motes');sky.replaceChildren();for(let i=0;i<(event==='bloom'?36:18);i++){const el=document.createElement('i');el.style.setProperty('--left',`${(i*41.7+8)%96}%`);el.style.setProperty('--top',`${(i*29.3+4)%71}%`);el.style.setProperty('--delay',`${-(i%10)*.7}s`);el.style.setProperty('--turn',`${(i*41)%180}deg`);sky.append(el);}}
  function refreshSaved(){if(!currentReading||!callbacks)return;const saved=callbacks.isSaved(currentReading.dayKey);$('#daily-save').disabled=saved;$('#daily-save').textContent=saved?'오늘의 말씀 보존됨':'오늘의 말씀 보존하기';}
  function tick(d=new Date()){
    const real=autoPhase(d), phase=prefs.phase==='auto'?real:prefs.phase, season=prefs.season==='auto'?autoSeason(d):prefs.season,event=prefs.event==='auto'?autoEvent(d):prefs.event;
    const p=phases[phase], se=seasons[season], ev=events[event];
    if(activePhase!==phase){activePhase=phase;document.body.dataset.cyclePhase=phase;document.documentElement.style.setProperty('--cycle-rgb',p.color);window.SanctumRitual.setPhase(phase);}
    document.body.dataset.cycleSeason=season;document.body.dataset.cycleEvent=event;
    if(activeSeason!==season||activeEvent!==event){makeSeason(season,event);activeSeason=season;}
    if(activeEvent!==event){activeEvent=event;makeSky(event);window.SanctumRitual.setEvent(event);}
    $('#hero-phase').textContent=p.name+(prefs.phase==='auto'?' · 자동':' · 고정');$('#hero-clock').textContent=`${pad(d.getHours())}:${pad(d.getMinutes())}`;
    $('#cycle-name').textContent=p.name;$('#cycle-desc').textContent=p.desc;
    const angle=prefs.phase==='auto'?(d.getHours()+d.getMinutes()/60)*15:p.angle;$('#cycle-hand').style.transform=`rotate(${angle}deg)`;
    const remaining=360-(d.getHours()%6*60+d.getMinutes());$('#cycle-next').textContent=prefs.phase==='auto'?`다음 위상까지 약 ${Math.floor(remaining/60)}시간 ${remaining%60}분`:'수동 고정 중 · 자동 연동을 선택하면 현재 위상으로 복귀합니다.';
    $('#season-name').textContent=se[0]+(prefs.season==='auto'?' · 자동':' · 고정');$('#season-desc').textContent=se[1];
    $('#event-status').textContent=`${ev[0]}${prefs.event==='auto'?' · 신전 달력':' · 수동 설정'} — ${ev[1]} (가상 현상)`;
    if(!currentReading||currentReading.dayKey!==dateKey(d)){currentReading=readingAt(d);$('#daily-date').textContent=currentReading.dayKey;$('#daily-theme').textContent=currentReading.theme+'의 말씀';$('#daily-message').textContent=currentReading.text;$('#daily-reflection').textContent='성찰 · '+currentReading.reflection;refreshSaved();}
  }
  function init(c){callbacks=c;$('#cycle-jump').addEventListener('click',()=>{$('#cycle-panel').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('#phase-select').focus({preventScroll:true});});for(const name of ['phase','season','event']){const el=$(`#${name}-select`);el.value=prefs[name];el.addEventListener('change',()=>{prefs[name]=el.value;store();tick();});}$('#daily-save').addEventListener('click',()=>{tick();if(!callbacks.isSaved(currentReading.dayKey))callbacks.save({...currentReading});refreshSaved();});tick();timer=setInterval(()=>tick(),1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});window.addEventListener('pageshow',()=>tick());}
  return {init,tick,refreshSaved,starSpeed:()=>phases[activePhase]?.speed||1,starColor:()=>phases[activePhase]?.color||'255,255,255',autoPhase,autoSeason,autoEvent,readingAt};
})();
