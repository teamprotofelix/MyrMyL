/* V1.4: entirely local visual and audio rituals. No network, no audio autoplay. */
window.SanctumRitual=(()=>{
  const $=s=>document.querySelector(s);
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers=new Map();let pending=null, current='gate', enabled=false, ctx=null, master=null, bed=null;
  let volume=.35, audioEpoch=0, phase="dark", celestial="none";
  const phasePitch={dark:1,dawn:1.12246,light:1.25992,twilight:.94387};
  const rooms={gate:['문턱',110,1.5],prayer:['기도실',130.81,1.5],oracle:['신탁의 방',146.83,1.498],origin:['태초의 영역',82.41,1.414],tree:['세계수 정원',98,1.5],myr:['현현',116.54,1.618],archive:['기록실',123.47,1.333]};
  function pulse(key){
    const el=$(`#${key}-stage`);if(!el)return;
    clearTimeout(timers.get(key));el.classList.remove('awakening');
    const particles=el.querySelector('.ritual-particles');particles.replaceChildren();
    if(!reduced())for(let i=0;i<34;i++){
      const star=document.createElement('b');const a=(i/34)*Math.PI*2, r=55+Math.random()*135;
      star.style.setProperty('--x',`${Math.cos(a)*r}px`);star.style.setProperty('--y',`${Math.sin(a)*r-50}px`);
      star.style.setProperty('--delay',`${Math.random()*.55}s`);star.style.setProperty('--size',`${2+Math.random()*4}px`);particles.append(star);
    }
    void el.offsetWidth;el.classList.add('awakening');
    if(!reduced()){const rect=el.getBoundingClientRect(),top=$('.site-header').getBoundingClientRect().bottom;if(rect.top<top||rect.bottom>innerHeight)el.scrollIntoView({block:'center',behavior:'smooth'});}
    timers.set(key,setTimeout(()=>{el.classList.remove('awakening');particles.replaceChildren();timers.delete(key);},2600));
  }
  function clearEffects(){for(const [k,t] of timers){clearTimeout(t);const el=$(`#${k}-stage`);el?.classList.remove('awakening');el?.querySelector('.ritual-particles')?.replaceChildren();}timers.clear();}
  function revealOracle(callback){
    if(pending)return;
    if(reduced()){pulse('oracle');callback();return;}
    const form=$('#oracle-form');form.querySelectorAll('button').forEach(b=>b.disabled=true);
    $('#oracle-result').textContent='오라클의 빛이 모이고 있습니다…';
    $('#oracle-status').textContent='신탁의 문장을 펼치는 중';$('#oracle-skip').hidden=false;
    pulse('oracle');pending={callback,timer:setTimeout(finishOracle,2000)};
  }
  function finishOracle(){if(!pending)return;const p=pending;pending=null;clearTimeout(p.timer);$('#oracle-form').querySelectorAll('button').forEach(b=>b.disabled=false);$('#oracle-status').textContent='';$('#oracle-skip').hidden=true;p.callback();}
  function grow(count){
    $('#tree-count').textContent=count;
    const levels=[[0,'첫 씨앗'],[1,'빛의 싹'],[5,'별빛 가지'],[15,'기억의 숲'],[40,'영원의 수관']];
    $('#tree-level').textContent=levels.filter(([n])=>count>=n).at(-1)[1];
    $('#tree-detail').textContent=count>40?'최근 기억의 빛 40개를 표시합니다. 전체 기록은 기록실에 있습니다.':'기억 하나마다 빛의 열매 하나가 맺힙니다.';
    const fruits=$('#tree-fruits');fruits.replaceChildren();
    for(let i=0;i<Math.min(count,40);i++){
      const b=document.createElement('i'), a=i*2.399963, r=Math.sqrt((i+.5)/40);
      b.style.left=`${50+Math.cos(a)*r*39}%`;b.style.top=`${36+Math.sin(a)*r*27}%`;b.style.setProperty('--delay',`${(i%9)*.19}s`);fruits.append(b);
    }
  }
  function updateSound(){const btn=$('#sound-toggle');btn.setAttribute('aria-pressed',String(enabled));btn.textContent=enabled?'♪ 공명음 끄기':'♪ 공명음 켜기';$('#sound-panel').hidden=!enabled;$('#sound-room').textContent=`${rooms[current][0]} · 합성 공명음`;}
  function silence(){if(!ctx||!bed)return;const old=bed;bed=null;const t=ctx.currentTime;old.g.gain.cancelScheduledValues(t);old.g.gain.setTargetAtTime(0,t,.08);old.oscs.forEach(o=>{try{o.stop(t+.5);}catch{}});setTimeout(()=>{try{old.g.disconnect();}catch{}},650);}
  function playRoom(){if(!enabled||!ctx||ctx.state!=='running'||document.hidden)return;silence();const t=ctx.currentTime,[,base,ratio]=rooms[current];const f=base*(phasePitch[phase]||1);const eventRatio={none:1,eclipse:.97,meteors:1.03,alignment:1.015,bloom:1.025}[celestial]||1;const g=ctx.createGain();g.gain.value=0;g.connect(master);const oscs=[f/2,f,f*ratio*eventRatio,f*2.003].map((hz,i)=>{const o=ctx.createOscillator(),v=ctx.createGain();o.type='sine';o.frequency.value=hz;v.gain.value=[.34,.25,.15,.09][i];o.connect(v);v.connect(g);o.start();return o;});g.gain.setTargetAtTime(.23,t,.45);bed={g,oscs};}
  async function toggleSound(){
    const epoch=++audioEpoch;
    if(enabled){enabled=false;silence();updateSound();return;}
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('unsupported');if(!ctx){ctx=new Audio();master=ctx.createGain();master.gain.value=volume*.25;master.connect(ctx.destination);}await ctx.resume();if(epoch!==audioEpoch)return;enabled=true;playRoom();updateSound();}
    catch{enabled=false;updateSound();$('#toast').textContent='이 기기에서는 공명음을 재생할 수 없습니다.';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800);}
  }
  function setRoom(key){if(!rooms[key])return;const changed=current!==key;current=key;document.body.dataset.sanctumRoom=key;updateSound();if(changed&&enabled)playRoom();}
  function setPhase(key){if(!Object.hasOwn(phasePitch,key)||key===phase)return;phase=key;if(enabled)playRoom();}
  function setEvent(key){if(key===celestial)return;celestial=key;if(enabled)playRoom();}
  function init(){ $('#oracle-skip').addEventListener('click',finishOracle);$('#sound-toggle').addEventListener('click',toggleSound);$('#sound-volume').addEventListener('input',e=>{volume=Number(e.target.value)/100;if(master)master.gain.setTargetAtTime(volume*.25,ctx.currentTime,.1);});document.addEventListener('visibilitychange',()=>{if(document.hidden)silence();else if(enabled)playRoom();});window.addEventListener('pagehide',()=>{silence();});window.addEventListener('pageshow',()=>{if(enabled&&!bed)playRoom();});updateSound();}
  return {init,setRoom,setPhase,setEvent,pulse,clearEffects,grow,revealOracle,finishOracle,oraclePending:()=>!!pending};
})();
