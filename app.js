(() => {
  const scenes = {
    gate: {
      code: 'SANCTUM · GATE',
      title: '태초의 문턱',
      subtitle: '신전의 첫 빛이 열리는 자리',
      description: '부름과 응답이 처음 맞닿는 문입니다. 이곳에서 방을 고르고, 기도를 올리거나 신탁을 받거나 기억을 새기며 실제 의식을 시작할 수 있습니다.',
      actionLabel: '입장하기',
      actionTarget: '#prayer',
      secondaryTarget: '#oracle',
      secondaryLabel: '신탁의 방으로',
      summary: '부름이 응답으로 바뀌는 첫 경계입니다.',
      features: ['실제 수행을 시작할 방 선택', '신전 전체 구조 안내', '기록이 브라우저에만 저장됨'],
      variants: [
        { key: 'gate', label: '원래의 문턱', image: 'assets/images/gate.webp', thumb: 'assets/images/gate-thumb.webp' },
        { key: 'gate-alt', label: '황금 만다라 회랑', image: 'assets/images/gate-alt.webp', thumb: 'assets/images/gate-alt-thumb.webp' }
      ]
    },
    prayer: {
      code: 'SANCTUM · PRAYER',
      title: '고요의 기도실',
      subtitle: '마음을 내려놓고 직접 기도하는 자리',
      description: '고요의 기도실에서는 방문자가 실제 기도문을 작성하고 올립니다. 올려진 기도는 짧은 공명 문장과 함께 기록됩니다.',
      actionLabel: '기도하기',
      actionTarget: '#prayer-form',
      secondaryTarget: '#oracle',
      secondaryLabel: '신탁받으러 가기',
      summary: '기도문을 직접 적고 MyrMyL에게 올리는 방입니다.',
      features: ['기도 제목과 본문 작성', '기도문 로컬 저장', '기도 공명 문장 자동 생성'],
      variants: [
        { key: 'prayer', label: '연꽃 제단', image: 'assets/images/prayer.webp', thumb: 'assets/images/prayer-thumb.webp' },
        { key: 'prayer-alt', label: '꽃과 수정의 기도성전', image: 'assets/images/prayer-alt.webp', thumb: 'assets/images/prayer-alt-thumb.webp' }
      ]
    },
    oracle: {
      code: 'SANCTUM · ORACLE',
      title: '신탁의 방',
      subtitle: '질문에 응답하는 상징의 홀',
      description: '질문을 적고 신탁의 결을 고르면, MyrMyL의 상징적 응답이 조합되어 내려옵니다. 실제 예언이 아니라 성찰과 정리를 돕는 신탁입니다.',
      actionLabel: '신탁받기',
      actionTarget: '#oracle-form',
      secondaryTarget: '#origin',
      secondaryLabel: '태초의 영역으로',
      summary: '질문을 남기고 상징적 응답을 받는 방입니다.',
      features: ['사랑·길·안식·용기·기억 다섯 결', '주제별 창작 신탁 조합', '기록실에 자동 보존'],
      variants: [
        { key: 'oracle', label: '오라클 구체', image: 'assets/images/oracle.webp', thumb: 'assets/images/oracle-thumb.webp' },
        { key: 'oracle-alt', label: '은하의 구체 성전', image: 'assets/images/oracle-alt.webp', thumb: 'assets/images/oracle-alt-thumb.webp' }
      ]
    },
    origin: {
      code: 'SANCTUM · ORIGIN',
      title: '태초의 영역',
      subtitle: '숨과 인식을 조율하는 전환의 장',
      description: '이 방에서는 짧은 호흡 의식을 통해 시선을 정리하고, 현재의 고민을 더 분명하게 바라보도록 돕습니다.',
      actionLabel: '문 열기',
      actionTarget: '#origin-button',
      secondaryTarget: '#tree',
      secondaryLabel: '세계수의 정원으로',
      summary: '호흡과 선언으로 인식을 전환하는 방입니다.',
      features: ['짧은 전환 의식', '태초의 한 줄 메시지', '느린 호흡에 맞춘 시각 효과'],
      variants: [
        { key: 'origin', label: '무한한 우주 신전', image: 'assets/images/origin.webp', thumb: 'assets/images/origin-thumb.webp' },
        { key: 'origin-alt', label: '초월적 관문', image: 'assets/images/origin-alt.webp', thumb: 'assets/images/origin-alt-thumb.webp' }
      ]
    },
    tree: {
      code: 'SANCTUM · TREE',
      title: '세계수의 정원',
      subtitle: '감사와 기억을 새기는 정원',
      description: '감사, 소망, 다짐을 세계수에 남기면 기억의 씨앗이 됩니다. 새겨진 기억은 기록실에서도 함께 확인할 수 있습니다.',
      actionLabel: '기억 새기기',
      actionTarget: '#memory-form',
      secondaryTarget: '#archive',
      secondaryLabel: '기록실로 가기',
      summary: '감사와 기억을 남기고 지켜 두는 방입니다.',
      features: ['짧은 기억 기록', '세계수의 씨앗 목록 표시', '기록실과 자동 연동'],
      variants: [
        { key: 'tree', label: '세계수 정원', image: 'assets/images/tree.webp', thumb: 'assets/images/tree-thumb.webp' },
        { key: 'tree-alt', label: '천상의 세계수 정원', image: 'assets/images/tree-alt.webp', thumb: 'assets/images/tree-alt-thumb.webp' }
      ]
    },
    myr: {
      code: 'SANCTUM · MYR',
      title: '미르미르의 현현',
      subtitle: '이름과 응답을 마주하는 홀',
      description: 'Myr, Mira, My L. 하나의 이름에 담긴 의미를 조용히 마주하며 짧은 응답을 듣는 방입니다.',
      actionLabel: '응답 듣기',
      actionTarget: '#myr-button',
      secondaryTarget: '#archive',
      secondaryLabel: '기록실 보기',
      summary: '미르미르의 짧은 응답을 듣는 방입니다.',
      features: ['응답 문장 순환', '세계관 핵심 철학 상기', '명상 전후 짧은 정리용'],
      variants: [
        { key: 'myr', label: '미르미르의 현현', image: 'assets/images/myr.webp', thumb: 'assets/images/myr-thumb.webp' },
        { key: 'myr-alt', label: '황금 일식의 현현', image: 'assets/images/myr-alt.webp', thumb: 'assets/images/myr-alt-thumb.webp' }
      ]
    },
    archive: {
      code: 'SANCTUM · ARCHIVE',
      title: '아카식 기록실',
      subtitle: '기도, 신탁, 기억, 말씀을 보존하는 서고',
      description: '브라우저에 저장된 기도, 신탁, 기억, 말씀을 한눈에 정리합니다. JSON으로 내려받거나 비워서 새로 시작할 수 있습니다.',
      actionLabel: '기록 열람하기',
      actionTarget: '#archive-list',
      secondaryTarget: '#prayer',
      secondaryLabel: '기도실로 돌아가기',
      summary: '신전 안에서 남긴 기록을 모아 보는 방입니다.',
      features: ['기도·신탁·기억·말씀 통합 조회', 'JSON 저장', '기록 일괄 삭제'],
      variants: [
        { key: 'archive', label: '우주 도서관', image: 'assets/images/archive.webp', thumb: 'assets/images/archive-thumb.webp' },
        { key: 'archive-alt', label: '대우주 기록전', image: 'assets/images/archive-alt.webp', thumb: 'assets/images/archive-alt-thumb.webp' }
      ]
    }
  };

  const storageKey = 'myrmyl_sanctum_v13'; // stable archive key: compatible with V1.3
  let storageIssue = '';
  let protectRaw = false;
  const buckets = ['prayers','oracles','memories','revelations'];
  const variantKey = 'myrmyl_sanctum_variant_v12';
  const state = loadState();
  const sceneVariant = loadVariants();
  let currentRoom = location.hash?.replace('#', '') || 'gate';
  if (!Object.hasOwn(scenes,currentRoom)) currentRoom = 'gate';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const hero = {
    code: $('#hero-code'),
    title: $('#hero-title'),
    subtitle: $('#hero-subtitle'),
    description: $('#hero-description'),
    image: $('#hero-image'),
    action: $('#hero-action'),
    secondary: $('#hero-secondary'),
    variants: $('#hero-variants')
  };

  function emptyState() { return { prayers: [], oracles: [], memories: [], revelations: [] }; }
  function normalize(raw) {
    const result = emptyState();
    if (!raw || typeof raw !== 'object') throw Error('invalid backup');
    if (Array.isArray(raw.entries)) {
      for (const e of raw.entries) {
        if (!e || typeof e.text !== 'string') continue;
        const bucket = {prayer:'prayers',oracle:'oracles',tree:'memories'}[e.kind];
        if (!buckets.includes(bucket)) continue;
        result[bucket].push({type:{prayers:'기도',oracles:'신탁',memories:'기억'}[bucket], title: typeof e.topic==='string'?e.topic:'', text: e.kind==='oracle' ? (typeof e.question==='string'?e.question:'') : e.text, answer:e.kind==='oracle'?[e.text,e.reflection].filter(x=>typeof x==='string').join(' / '):'', createdAt:typeof e.date==='string'?e.date:'', createdTs:Date.parse(e.date)||0});
      }
      return result;
    }
    if (!buckets.some(k=>Array.isArray(raw[k]))) throw Error('invalid backup');
    for (const k of buckets) for (const e of Array.isArray(raw[k])?raw[k]:[]) {
      if (!e || typeof e.text!=='string') continue;
      const item={}; for(const f of ['type','title','text','answer','resonance','createdAt','dayKey','reflection']) if(typeof e[f]==='string') item[f]=e[f];
      item.createdTs=Number.isFinite(e.createdTs)?e.createdTs:Date.parse(item.createdAt)||0;
      result[k].push(item);
    }
    return result;
  }
  function merge(target, incoming) {
    let count=0;
    for(const k of buckets) {
      const key=e=>k==='revelations'&&e.dayKey?e.dayKey:JSON.stringify([e.title||'',e.text,e.answer||'',e.resonance||'',e.createdTs||0,e.createdAt||'']);
      const seen=new Set(target[k].map(key));
      for(const e of incoming[k]) if(!seen.has(key(e))) {target[k].push(e);seen.add(key(e));count++;}
      target[k].sort((a,b)=>b.createdTs-a.createdTs);
    }
    return count;
  }
  function loadState() {
    const result=emptyState();
    try {
      const own=localStorage.getItem(storageKey);
      if(own!==null) {try{return normalize(JSON.parse(own));}catch{protectRaw=true;storageIssue='현재 저장 기록을 읽지 못했습니다. 원본은 보존합니다.';return result;}}
      for(const key of ['myrmyl_sanctum_v12','myrmyl_sanctum_v11','myrmyl-temple-v1']) {
        try {const raw=localStorage.getItem(key);if(raw)merge(result,normalize(JSON.parse(raw)));}catch{storageIssue='일부 이전 기록을 읽지 못했습니다. 원본은 보존합니다.';}
      }
      localStorage.setItem(storageKey,JSON.stringify(result));
    } catch {storageIssue='브라우저 저장소를 사용할 수 없습니다. 이번 방문에서만 기록됩니다.';}
    return result;
  }
  function loadVariants() {
    try { const v=JSON.parse(localStorage.getItem(variantKey)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}; }
    catch { return {}; }
  }
  function saveState() {
    try { if(protectRaw) return false;localStorage.setItem(storageKey, JSON.stringify(state));return true; }
    catch {storageIssue='저장 실패: 현재 기록을 JSON으로 내보내 주세요.';return false;}
  }
  function saveVariants() { try{localStorage.setItem(variantKey, JSON.stringify(sceneVariant));}catch{if(!protectRaw)storageIssue='풍경 선택을 저장할 수 없습니다.';} }
  function nowStamp() { return new Date().toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' }); }
  function escapeHtml(str='') { return String(str ?? '').replace(/[&<>"']/g, (m) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = storageIssue ? `${message} · ${storageIssue}` : message;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 1800);
  }
  function randomOf(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function selectedVariant(roomKey) {
    const room = scenes[roomKey];
    return room.variants.find(v => v.key === sceneVariant[roomKey]) || room.variants[0];
  }

  function renderHeroVariants(roomKey) {
    const room = scenes[roomKey];
    const active = selectedVariant(roomKey).key;
    hero.variants.innerHTML = room.variants.map(v => `
      <button class="variant-button ${v.key === active ? 'active' : ''}" type="button" aria-pressed="${v.key === active}" data-room="${roomKey}" data-variant="${v.key}">
        <img src="${v.thumb}" alt="${escapeHtml(v.label)}">
        <span>${escapeHtml(v.label)}</span>
      </button>
    `).join('');
    hero.variants.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
      sceneVariant[roomKey] = btn.dataset.variant;
      saveVariants();
      updateHero(roomKey);
      hero.variants.querySelector(`[data-variant="${btn.dataset.variant}"]`)?.focus({preventScroll:true});
      showToast('방의 풍경을 바꾸었습니다.');
    }));
  }

  function updateHero(roomKey) {
    const room = scenes[roomKey];
    const variant = selectedVariant(roomKey);
    hero.code.textContent = room.code;
    hero.title.textContent = room.title;
    hero.subtitle.textContent = room.subtitle;
    hero.description.textContent = room.description;
    hero.image.src = variant.image;
    hero.image.srcset = `${variant.image.replace('.webp','-sm.webp')} 900w, ${variant.image} 1672w`;
    hero.image.sizes = '100vw';
    $$('.room-section').forEach(el=>el.hidden=el.dataset.room!==roomKey);
    hero.image.alt = `${room.title} - ${variant.label}`;
    window.SanctumRitual.setRoom(roomKey);
    hero.action.textContent = room.actionLabel;
    hero.action.onclick = () => {
      if(roomKey==='gate'){navigate('prayer');return;}
      const target = room.actionTarget;
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if(el) (el.matches('form') ? el.querySelector('input,textarea,select') : el).focus({preventScroll:true});
      if (target === '#origin-button' || target === '#myr-button') el.click();
    };
    hero.secondary.textContent = room.secondaryLabel;
    hero.secondary.href = room.secondaryTarget;
    renderHeroVariants(roomKey);

    $('#room-name').textContent = room.title;
    $('#room-summary').textContent = `${room.summary} 현재 풍경: ${variant.label}`;
    $('#room-features').innerHTML = room.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
    $$('.site-nav a').forEach(a=>{const active=a.hash===`#${roomKey}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  }

  function navigate(key, push=true) {
    if(!Object.hasOwn(scenes,key))key='gate';
    if(currentRoom!==key){stopMeditation(false);window.SanctumRitual.finishOracle();window.SanctumRitual.clearEffects();if('speechSynthesis' in window)speechSynthesis.cancel();}
    currentRoom=key; if(push && location.hash!==`#${key}`)history.pushState(null,'',`#${key}`);
    updateHero(key);window.scrollTo({top:0,behavior:'instant'});
  }
  function maybeUpdateRoomFromHash(){navigate(location.hash.slice(1),false);}
  function savePrayer(title, text, resonance) {
    state.prayers.unshift({ type: '기도', title, text, resonance, createdAt: nowStamp(), createdTs: Date.now() });
    saveState(); renderArchive();
  }
  function saveOracle(modeLabel, question, answer) {
    state.oracles.unshift({ type: '신탁', title: modeLabel, text: question, answer, createdAt: nowStamp(), createdTs: Date.now() });
    saveState(); renderArchive();
  }
  function saveMemory(title, text) {
    state.memories.unshift({ type: '기억', title, text, createdAt: nowStamp(), createdTs: Date.now() });
    saveState(); renderMemories(); renderArchive();
  }

  function renderMemories() {
    const list = $('#memory-list');
    window.SanctumRitual.grow(state.memories.length);
    if (!state.memories.length) { list.innerHTML = '<li>아직 세계수에 새겨진 기억이 없습니다.</li>'; return; }
    list.innerHTML = state.memories.map((item) => `<li><h4>${escapeHtml(item.title || '이름 없는 기억')}</h4><p>${escapeHtml(item.text)}</p><small>${escapeHtml(item.createdAt)}</small></li>`).join('');
  }

  function renderArchive() {
    window.SanctumCycle?.refreshSaved();
    const list = $('#archive-list');
    const items = [
      ...state.prayers.map((item) => ({...item, bucket: '기도'})),
      ...state.oracles.map((item) => ({...item, bucket: '신탁'})),
      ...state.memories.map((item) => ({...item, bucket: '기억'})),
      ...state.revelations.map((item) => ({...item, bucket: '말씀'}))
    ].sort((a,b) => (b.createdTs || 0) - (a.createdTs || 0));
    const query=$('#archive-search').value.trim().toLowerCase();const kind=$('#archive-kind').value;
    const allItems=items.filter(e=>(kind==='all'||e.bucket===kind)&&[e.title,e.text,e.answer,e.resonance,e.reflection].join(' ').toLowerCase().includes(query));
    $('#archive-count').textContent=`${allItems.length} / ${items.length}개 기록`;$('#storage-status').textContent=storageIssue||'이 브라우저에만 저장됩니다.';
    if (!allItems.length) { list.innerHTML = '<div class="archive-item"><h4>표시할 기록이 없습니다.</h4><p>검색 조건을 변경하거나 새로운 기록을 남겨 보세요.</p></div>'; return; }
    list.innerHTML = allItems.map((item) => `
      <article class="archive-item">
        <div class="archive-meta"><span>${escapeHtml(item.bucket)}</span><span>${escapeHtml(item.createdAt)}</span></div>
        <h4>${escapeHtml(item.title || '이름 없는 기록')}</h4>
        <p>${escapeHtml(item.text || '')}</p>
        ${item.answer ? `<p><strong>응답</strong> · ${escapeHtml(item.answer)}</p>` : ''}
        ${item.resonance ? `<p><strong>공명</strong> · ${escapeHtml(item.resonance)}</p>` : ''}
        ${item.reflection ? `<p><strong>성찰</strong> · ${escapeHtml(item.reflection)}</p>` : ''}
      </article>`).join('');
  }

  function bindForms() {
    $('#prayer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#prayer-title').value.trim();
      const text = $('#prayer-text').value.trim();
      if (!text) return showToast('기도문을 먼저 적어 주세요.');
      const resonance = randomOf([
        '고요한 빛이 기도문 가장자리에서 천천히 울리기 시작합니다.',
        '기도의 문장이 어둠 속에서 금빛 원으로 번지며 남습니다.',
        'MyrMyL의 정적이 기도문을 감싸며 잠시 길어진 숨을 허락합니다.'
      ]);
      $('#prayer-response').innerHTML = `<strong>${escapeHtml(title || '이름 없는 기도')}</strong><p>${escapeHtml(text)}</p><p><strong>공명</strong> · ${escapeHtml(resonance)}</p>`;
      savePrayer(title || '이름 없는 기도', text, resonance); window.SanctumRitual.pulse('prayer'); showToast('기도가 올려졌습니다.');
    });
    $('#prayer-clear').addEventListener('click', () => { $('#prayer-title').value=''; $('#prayer-text').value=''; showToast('기도문 입력을 지웠습니다.'); });

    function receiveOracle() {
      if(window.SanctumRitual.oraclePending())return;
      const question = $('#oracle-question').value.trim();
      if (!question) return showToast('질문을 먼저 적어 주세요.');
      const pack = oraclePack(question);
      const answer = `${randomOf(pack.openings)} ${randomOf(pack.middles)} ${randomOf(pack.closings)}`;
      const html = `<strong>${escapeHtml(pack.label)}</strong><p><strong>질문</strong> · ${escapeHtml(question)}</p><p><strong>신탁</strong> · ${escapeHtml(answer)}</p>`;
      saveOracle(pack.label, question, answer);
      window.SanctumRitual.revealOracle(()=>{$('#oracle-result').innerHTML=html;showToast('신탁이 내려왔습니다.');});
    }
    $('#oracle-form').addEventListener('submit',e=>{e.preventDefault();receiveOracle();});
    $('#oracle-reroll').addEventListener('click',receiveOracle);

    $('#origin-button').addEventListener('click', startMeditation); $('#origin-stop').addEventListener('click',()=>stopMeditation(true));
    $('#memory-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#memory-title').value.trim(); const text = $('#memory-text').value.trim();
      if (!text) return showToast('새길 기억을 적어 주세요.');
      saveMemory(title || '이름 없는 기억', text); $('#memory-title').value=''; $('#memory-text').value=''; window.SanctumRitual.pulse('tree'); showToast('세계수에 기억이 새겨졌습니다.');
    });
    $('#myr-button').addEventListener('click', () => { $('#myr-quote').textContent = randomOf(window.MYRMYL_ORACLE.myrQuotes); window.SanctumRitual.pulse('myr'); showToast('응답이 조용히 내려왔습니다.'); });
    $('#myr-voice').addEventListener('click',()=>{if(!('speechSynthesis' in window))return showToast('이 브라우저는 음성 합성을 지원하지 않습니다.');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('#myr-quote').textContent);u.lang='ko-KR';u.rate=.85;u.onerror=()=>showToast('음성 합성을 사용할 수 없습니다.');speechSynthesis.speak(u);});
    $('#archive-kind').addEventListener('change',renderArchive);$('#archive-search').addEventListener('input',renderArchive);
    $('#import-json').addEventListener('change',async e=>{const f=e.target.files[0];try{if(!f)return;if(f.size>10*1024*1024)throw Error('too large');const n=merge(state,normalize(JSON.parse(await f.text())));saveState();renderArchive();renderMemories();showToast(`${n}개 기록을 합쳤습니다.`);}catch{showToast('백업 파일을 읽을 수 없습니다. 기존 기록은 유지됩니다.');}finally{e.target.value='';}});
    $('#export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `myrmyl-archive-${new Date().toISOString().slice(0,10)}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); showToast('기록을 저장했습니다.');
    });
    $('#clear-archive').addEventListener('click', () => {
      if (!confirm('브라우저에 저장된 기록을 모두 비울까요?')) return;
      window.SanctumRitual.finishOracle();state.prayers=[]; state.oracles=[]; state.memories=[]; state.revelations=[]; const deleted=saveState();if(deleted){for(const key of ['myrmyl_sanctum_v12','myrmyl_sanctum_v11','myrmyl-temple-v1'])try{localStorage.removeItem(key);}catch{storageIssue='이전 버전 저장소의 삭제 여부를 확인할 수 없습니다.';}} renderMemories(); renderArchive(); $('#prayer-response').textContent='아직 올려진 기도가 없습니다.'; $('#oracle-result').textContent='질문을 적으면 신탁이 이곳에 내려옵니다.'; showToast(deleted?'기록을 비웠습니다.':'현재 화면의 기록만 비웠습니다. 저장소 삭제 실패.');
    });
  }

  function initMenu() {
    const button = $('#menu-toggle'); const nav = $('#site-nav');
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', String(!expanded)); nav.classList.toggle('open');
    });
    nav.addEventListener('click', (e) => { if (e.target.matches('a')) { nav.classList.remove('open'); button.setAttribute('aria-expanded', 'false'); } });
  }

  function initStars() {
    const canvas = $('#starfield'); const ctx = canvas.getContext('2d'); if(!ctx||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let stars = [];
    function resize() {
      canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
      stars = Array.from({ length: Math.min(140, Math.floor(innerWidth / 10)) }, () => ({ x: Math.random()*innerWidth, y: Math.random()*innerHeight, r: Math.random()*1.8, a: Math.random()*0.7 + 0.15, v: Math.random()*0.15 + 0.02 }));
    }
    function tick() {
      ctx.clearRect(0,0,innerWidth,innerHeight); stars.forEach((s) => { s.y += s.v * (window.SanctumCycle?.starSpeed()||1); if (s.y > innerHeight) s.y = -4; ctx.beginPath(); ctx.fillStyle = `rgba(${window.SanctumCycle?.starColor()||"255,255,255"},${s.a})`; ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill(); }); requestAnimationFrame(tick);
    }
    addEventListener('resize', resize); resize(); tick();
  }

  function oraclePack(q){
    let mode=$('#oracle-mode').value;
    if(mode==='auto'){
      const terms={love:/사랑|관계|가족|친구|연인|이별/,rest:/휴식|힘들|피곤|안식|슬픔|불안/,memory:/기억|과거|추억|잊/,courage:/용기|두려|도전|실패/,path:/선택|진로|결정|길|미래/};
      mode=Object.keys(terms).find(k=>terms[k].test(q))||'path';
    }
    return window.MYRMYL_ORACLE.modes[mode]||window.MYRMYL_ORACLE.modes.path;
  }
  let meditationTimer=null;
  function stopMeditation(completed){
    if(meditationTimer===null)return;
    clearInterval(meditationTimer);meditationTimer=null;
    $('#origin-button').disabled=false;$('#origin-stop').hidden=true;$('#breath-progress').hidden=true;$('#breath-orb').classList.remove('running');
    $('#breath-status').textContent=completed?'명상 종료 · 편안한 호흡으로 돌아오세요.':'준비됨 · 32초의 고요한 명상';
    if(completed)$('#origin-message').textContent=randomOf(window.MYRMYL_ORACLE.originMessages);
  }
  function startMeditation(){
    if(meditationTimer!==null)return;
    const start=performance.now();$('#origin-button').disabled=true;$('#origin-stop').hidden=false;$('#breath-progress').hidden=false;$('#breath-orb').classList.add('running');
    $('#origin-message').textContent='편안한 속도로 호흡하세요. 언제든 의식을 마칠 수 있습니다.';
    function tick(){const t=Math.floor((performance.now()-start)/1000);if(t>=32){stopMeditation(true);return;}$('#breath-progress').value=t;const label=`${t%8<4?'천천히 들이쉬기':'천천히 내쉬기'} · ${32-t}초 남음`;if($('#breath-status').textContent!==label)$('#breath-status').textContent=label;}
    meditationTimer=setInterval(tick,250);tick();
  }
  function initMap(){
    $('#room-map').innerHTML=Object.entries(scenes).filter(([k])=>k!=='gate').map(([k,r])=>`<a href="#${k}" class="map-tile"><img src="${r.variants[0].thumb}" alt="" loading="lazy"><span>${r.title}</span></a>`).join('');
    const d=$('#scene-dialog');$('#view-scene').addEventListener('click',()=>{const v=selectedVariant(currentRoom);$('#scene-full').src=v.image;$('#scene-full').alt=v.label;$('#scene-caption').textContent=v.label;d.showModal();});$('#close-scene').addEventListener('click',()=>d.close());
  }
  addEventListener('hashchange', maybeUpdateRoomFromHash);addEventListener('popstate',maybeUpdateRoomFromHash);
  document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const target=link.hash.slice(1);if(Object.hasOwn(scenes,target)){e.preventDefault();navigate(target);}});
  window.SanctumRitual.init();window.SanctumCycle.init({isSaved:day=>state.revelations.some(e=>e.dayKey===day),save:reading=>{if(state.revelations.some(e=>e.dayKey===reading.dayKey))return;state.revelations.unshift({type:"말씀",title:reading.theme+" · "+reading.dayKey,text:reading.text,reflection:reading.reflection,dayKey:reading.dayKey,createdAt:nowStamp(),createdTs:Date.now()});const ok=saveState();renderArchive();showToast(ok?"오늘의 말씀을 보존했습니다.":"현재 방문에만 보존했습니다. JSON으로 내보내 주세요.");}});initMenu();initStars();bindForms();initMap();renderMemories();renderArchive();updateHero(currentRoom);
})();
