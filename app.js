/* 홋카이도 골프 & 온천 여행 앱 */
const STORAGE_KEY = 'japan_golf_v1';
const SYNC_KEY = 'japan_golf_sync_v1';
const FILE_NAME = '홋카이도_골프여행_데이터.json';
const GIST_FILENAME = 'japan_golf.json';
const PULL_INTERVAL_MS = 30000;
const PUSH_DEBOUNCE_MS = 2000;

function deepClone(o){return JSON.parse(JSON.stringify(o))}
let DATA = (()=>{
  try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const p=JSON.parse(raw);if(p&&p.itinerary)return p}}catch{}
  return deepClone(window.INITIAL_DATA);
})();

function escape(s){if(s==null)return'';return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function nl2br(s){return escape(s).replace(/\n/g,'<br>')}
function fmtKRW(n){if(!n)return'0';return Math.round(n).toLocaleString('ko-KR')}
function fmtShort(n){n=Math.round(n||0);const a=Math.abs(n);if(a>=1e8)return(n/1e8).toFixed(2)+'억';if(a>=1e4)return(n/1e4).toFixed(0)+'만';return n.toLocaleString()}

function saveData(silent,opts){
  opts=opts||{};
  if(!opts.fromRemote)DATA.updatedAt=new Date().toISOString();
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(DATA));if(!silent)flashSync('saved')}catch{toast('저장 실패','err')}
  if(!opts.fromRemote){const c=getSyncConfig();if(c.enabled&&c.token&&c.gistId)schedulePush()}
}
function flashSync(s){const d=document.getElementById('syncDot'),t=document.getElementById('syncText');if(!d)return;if(s==='dirty'){d.classList.add('dirty');t.textContent='저장 중…'}else if(s==='syncing'){d.classList.add('dirty');t.textContent='동기화 중…'}else if(s==='cloud'){d.classList.remove('dirty');t.textContent='☁ 클라우드 동기화'}else{d.classList.remove('dirty');t.textContent='자동 저장됨'}}

let toastTimer;
function toast(m,k){const e=document.getElementById('toast');e.textContent=m;e.className='toast show '+(k||'');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),2400)}

function showView(v){document.querySelectorAll('.view').forEach(e=>e.classList.remove('active'));document.getElementById('view-'+v).classList.add('active');document.querySelectorAll('.nav-tab').forEach(t=>t.classList.toggle('active',t.dataset.view===v));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('.nav-tab').forEach(t=>t.addEventListener('click',()=>showView(t.dataset.view)));
document.getElementById('settingsBtn').addEventListener('click',()=>showView('settings'));

// 환율 토글
function bindFx(){
  const el=document.getElementById('fxInput');
  el.value=DATA.exchangeRate||930;
  el.addEventListener('change',e=>{
    const v=parseInt(e.target.value)||930;
    DATA.exchangeRate=v;
    flashSync('dirty');saveData();renderCost();renderDash();
  });
}

// 비용 계산
function lineTotal(c){return (c.unitPrice||0)*(c.count||0)}
function totalCost(){return DATA.costs.reduce((s,c)=>s+lineTotal(c),0)}

// 대시보드
function renderDash(){
  document.getElementById('updatedDate').textContent=DATA.updated||'';
  const t=totalCost();
  document.getElementById('kpiTotalCost').innerHTML=fmtShort(t)+'<span class="unit">원</span>';
  document.getElementById('kpiCostPP').textContent='1인 '+fmtShort(t/2)+'원';

  // 여행 기본 정보 그리드
  const ov=DATA.overview;
  const labels = [
    ['period','여행 기간'],['days','총 일수'],['destination','목적지'],['people','인원'],
    ['flight','항공'],['transport','이동 수단'],['rounds','라운딩'],['budget','예산 등급'],
    ['courses','골프장'],['stay','숙박'],['michelin','미쉐린'],['concept','여행 컨셉']
  ];
  document.getElementById('ovGrid').innerHTML = labels.map(([k,l])=>
    `<div class="ov-card" data-ov="${k}">
      <div class="ov-label">${escape(l)}</div>
      <div class="ov-value">${escape(ov[k]||'-')}</div>
    </div>`
  ).join('');
  document.querySelectorAll('#ovGrid [data-ov]').forEach(el=>el.addEventListener('click',()=>openOvModal(el.dataset.ov)));

  // 일정 미니 카드
  document.getElementById('dashItinerary').innerHTML = DATA.itinerary.map(d=>`
    <div class="day-card" data-iid="${d.id}">
      <div class="day-card-top">
        <div><span class="day-num">${escape(d.day)}</span><span class="day-date">${escape(d.date)} (${escape(d.dow)})</span></div>
        <div class="day-weather">${escape(d.weather)}</div>
      </div>
      <div class="day-row"><div class="label">오전 ⛳</div><div class="text">${nl2br(d.morning)}</div></div>
      <div class="day-row"><div class="label">오후 🛁</div><div class="text">${nl2br(d.afternoon)}</div></div>
      <div class="day-row"><div class="label">저녁 🍣</div><div class="text">${nl2br(d.evening)}</div></div>
      <div class="day-row"><div class="label">숙박</div><div class="text">${nl2br(d.stay)}</div></div>
    </div>
  `).join('');
  document.querySelectorAll('#dashItinerary [data-iid]').forEach(el=>el.addEventListener('click',()=>openItineraryModal(parseInt(el.dataset.iid))));
}

// 일별 일정 페이지
function renderItinerary(){
  document.getElementById('itineraryList').innerHTML = DATA.itinerary.map(d=>`
    <div class="day-card" data-iid="${d.id}">
      <div class="day-card-top">
        <div><span class="day-num">${escape(d.day)}</span><span class="day-date">${escape(d.date)} (${escape(d.dow)})</span></div>
        <div class="day-weather">${escape(d.weather)}</div>
      </div>
      <div class="day-row"><div class="label">오전 ⛳</div><div class="text">${nl2br(d.morning)}</div></div>
      <div class="day-row"><div class="label">오후 🛁</div><div class="text">${nl2br(d.afternoon)}</div></div>
      <div class="day-row"><div class="label">저녁 🍣</div><div class="text">${nl2br(d.evening)}</div></div>
      <div class="day-row"><div class="label">숙박</div><div class="text">${nl2br(d.stay)}</div></div>
    </div>
  `).join('');
  document.querySelectorAll('#itineraryList [data-iid]').forEach(el=>el.addEventListener('click',()=>openItineraryModal(parseInt(el.dataset.iid))));
}

// 비용 표
function renderCost(){
  const cats = {};
  DATA.costs.forEach(c=>{if(!cats[c.category])cats[c.category]=[];cats[c.category].push(c)});
  const tbody = document.querySelector('#costTable tbody');
  let html='', grand=0;
  Object.keys(cats).forEach(cat=>{
    let sub=0;
    cats[cat].forEach(c=>{
      const total=lineTotal(c);sub+=total;grand+=total;
      html += `<tr data-cid="${c.id}">
        <td data-label="구분"><span class="cat-tag">${escape(c.category)}</span></td>
        <td data-label="항목"><b>${escape(c.item)}</b></td>
        <td data-label="세부">${escape(c.detail)}</td>
        <td data-label="단가" class="r">${fmtKRW(c.unitPrice)}</td>
        <td data-label="인원" class="r">${c.count}</td>
        <td data-label="소계" class="r" style="color:var(--gold-deep);font-weight:700">${fmtKRW(total)}</td>
        <td data-label="비고" style="font-size:11.5px;color:var(--text-muted)">${escape(c.note||'')}</td>
      </tr>`;
    });
    html += `<tr class="subtotal"><td></td><td>${escape(cat)} 소계</td><td>(${cats[cat].length}건)</td><td></td><td></td><td class="r">${fmtKRW(sub)}</td><td></td></tr>`;
  });
  html += `<tr class="total"><td></td><td colspan="4">2인 총 비용 (환율 100¥ = ${DATA.exchangeRate||930}원)</td><td class="r">${fmtKRW(grand)}원</td><td>1인 ${fmtKRW(grand/2)}원</td></tr>`;
  tbody.innerHTML = html;
  document.querySelectorAll('#costTable [data-cid]').forEach(el=>el.addEventListener('click',()=>openCostModal(parseInt(el.dataset.cid))));
}

// 골프
function renderGolf(){
  document.getElementById('golfList').innerHTML = DATA.courses.map(c=>`
    <div class="detail-card" data-coid="${c.id}">
      <div class="dc-top">
        <div class="dc-name">${escape(c.name)}</div>
        <div class="dc-meta">${escape(c.day)}</div>
      </div>
      <div class="dc-row"><span class="l">홀 수</span><span class="v">${escape(c.holes)}</span></div>
      <div class="dc-row"><span class="l">공항 거리</span><span class="v">${escape(c.distance)}</span></div>
      <div class="dc-row"><span class="l">노캐디</span><span class="v">${escape(c.caddie)}</span></div>
      <div class="dc-row"><span class="l">2인 플레이</span><span class="v">${escape(c.play)}</span></div>
      <div class="dc-row"><span class="l">그린피</span><span class="v" style="color:var(--gold-deep);font-weight:700">${escape(c.fee)}</span></div>
      <div class="dc-features">${nl2br(c.features)}</div>
    </div>
  `).join('');
  document.querySelectorAll('#golfList [data-coid]').forEach(el=>el.addEventListener('click',()=>openCourseModal(parseInt(el.dataset.coid))));
  document.getElementById('golfTipsList').innerHTML = DATA.golfTips.map(t=>`<li>${escape(t)}</li>`).join('');
}

// 숙박·온천
function renderStay(){
  document.getElementById('stayList').innerHTML = DATA.stays.map(s=>`
    <div class="detail-card onsen" data-sid="${s.id}">
      <div class="dc-top">
        <div class="dc-name">${escape(s.name)}</div>
        <div class="dc-meta">${escape(s.nights)}</div>
      </div>
      <div class="dc-row"><span class="l">위치</span><span class="v">${escape(s.location)}</span></div>
      <div class="dc-row"><span class="l">요금</span><span class="v" style="color:var(--gold-deep);font-weight:700">${escape(s.priceJpy)}</span></div>
      <div class="dc-row"><span class="l">온천</span><span class="v" style="color:var(--teal);font-weight:700">${escape(s.onsen)}</span></div>
      <div class="dc-features">${nl2br(s.features)}</div>
    </div>
  `).join('');
  document.querySelectorAll('#stayList [data-sid]').forEach(el=>el.addEventListener('click',()=>openStayModal(parseInt(el.dataset.sid))));
  document.getElementById('onsenTipsList').innerHTML = DATA.onsenTips.map(t=>`<li><b>${escape(t.type)}:</b> ${escape(t.benefit)}</li>`).join('');
}

// 맛집
function renderFood(){
  document.getElementById('foodList').innerHTML = DATA.restaurants.map(r=>{
    const ms = r.name.includes('미쉐린')?'michelin':'';
    const rs = r.reserve.startsWith('✅✅')?'must':r.reserve.startsWith('✅')?'rec':'any';
    return `<div class="rest-card ${ms}" data-rid="${r.id}">
      <div class="rest-top">
        <div><span class="rest-day">${escape(r.day)}</span> <span class="rest-name">${escape(r.name)}</span></div>
        <span class="rest-genre">${escape(r.genre)}</span>
      </div>
      <div class="rest-menu">${escape(r.menu)}</div>
      <div class="rest-foot">
        <span class="rest-price">${escape(r.price)}</span>
        <span class="rest-reserve ${rs}">${escape(r.reserve)}</span>
      </div>
    </div>`;
  }).join('');
  document.querySelectorAll('#foodList [data-rid]').forEach(el=>el.addEventListener('click',()=>openRestaurantModal(parseInt(el.dataset.rid))));
  document.getElementById('michelinTipsList').innerHTML = DATA.michelinTips.map(t=>`<li>${escape(t)}</li>`).join('');
}

// 체크리스트
function renderChecklist(){
  const groups={};
  DATA.checklist.forEach(c=>{if(!groups[c.phase])groups[c.phase]=[];groups[c.phase].push(c)});
  document.getElementById('checklistContainer').innerHTML = Object.entries(groups).map(([phase,items])=>`
    <div class="checklist-group">
      <h4>▶ ${escape(phase)}</h4>
      ${items.map(c=>`<div class="check-item ${c.done?'done':''}" data-cid="${c.id}">
        <div class="check-box">✓</div>
        <div style="flex:1">
          <div class="check-text">${escape(c.item)}</div>
          ${c.note?`<div class="check-note">${escape(c.note)}</div>`:''}
        </div>
        <div class="check-when">${escape(c.when||'')}</div>
      </div>`).join('')}
    </div>
  `).join('');
  document.querySelectorAll('#checklistContainer [data-cid]').forEach(el=>el.addEventListener('click',()=>{
    const id=parseInt(el.dataset.cid);const c=DATA.checklist.find(x=>x.id===id);
    if(c){c.done=!c.done;flashSync('dirty');saveData();renderChecklist()}
  }));
}

// 편집 모달
let modalCtx=null;
function showModal(title,sub,html,hasDel){
  document.getElementById('modalTitle').textContent=title;
  document.getElementById('modalSub').textContent=sub;
  document.getElementById('modalBody').innerHTML=html;
  document.getElementById('modalBg').classList.add('active');
  document.getElementById('btnDelete').style.display=hasDel?'inline-flex':'none';
}
function closeModal(){document.getElementById('modalBg').classList.remove('active');modalCtx=null}
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalCancel').addEventListener('click',closeModal);
document.getElementById('modalBg').addEventListener('click',e=>{if(e.target.id==='modalBg')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

function openOvModal(k){
  modalCtx={kind:'overview',key:k};
  const labels = {period:'여행 기간',days:'총 일수',destination:'목적지',people:'인원',flight:'항공',transport:'이동 수단',rounds:'라운딩',budget:'예산 등급',courses:'골프장',stay:'숙박',michelin:'미쉐린',concept:'여행 컨셉'};
  showModal(labels[k]+' 수정','여행 기본 정보',`<div class="field"><label>${escape(labels[k])}</label><textarea id="f-val">${escape(DATA.overview[k]||'')}</textarea></div>`,false);
}
function openItineraryModal(id){
  const r = DATA.itinerary.find(x=>x.id===id);
  modalCtx={kind:'itinerary',id};
  showModal(r.day+' 수정', r.date+' '+r.dow, `
    <div class="field-row">
      <div class="field"><label>날짜 (D넘버)</label><input id="f-day" value="${escape(r.day)}"></div>
      <div class="field"><label>요일</label><input id="f-dow" value="${escape(r.dow)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>날짜</label><input id="f-date" type="date" value="${escape(r.date)}"></div>
      <div class="field"><label>날씨</label><input id="f-weather" value="${escape(r.weather)}"></div>
    </div>
    <div class="field"><label>오전 ⛳</label><textarea id="f-morning">${escape(r.morning)}</textarea></div>
    <div class="field"><label>오후 🛁</label><textarea id="f-afternoon">${escape(r.afternoon)}</textarea></div>
    <div class="field"><label>저녁 🍣</label><textarea id="f-evening">${escape(r.evening)}</textarea></div>
    <div class="field"><label>숙박</label><textarea id="f-stay">${escape(r.stay)}</textarea></div>
  `, false);
}
function openCostModal(id){
  const r = DATA.costs.find(x=>x.id===id);
  modalCtx={kind:'cost',id};
  showModal('비용 항목 수정', r.item, `
    <div class="field-row">
      <div class="field"><label>구분</label><input id="f-category" value="${escape(r.category)}"></div>
      <div class="field"><label>항목</label><input id="f-item" value="${escape(r.item)}"></div>
    </div>
    <div class="field"><label>세부내용</label><textarea id="f-detail">${escape(r.detail)}</textarea></div>
    <div class="field-row">
      <div class="field"><label>단가 (원)</label><input id="f-unitPrice" type="number" value="${r.unitPrice}"></div>
      <div class="field"><label>인원/개수</label><input id="f-count" type="number" value="${r.count}"></div>
    </div>
    <div class="field"><label>비고</label><input id="f-note" value="${escape(r.note||'')}"></div>
  `, true);
}
function openCourseModal(id){
  const r = DATA.courses.find(x=>x.id===id);
  modalCtx={kind:'course',id};
  showModal('골프장 수정', r.name, `
    <div class="field-row">
      <div class="field"><label>날짜 (D)</label><input id="f-day" value="${escape(r.day)}"></div>
      <div class="field"><label>홀 수</label><input id="f-holes" value="${escape(r.holes)}"></div>
    </div>
    <div class="field"><label>골프장명</label><input id="f-name" value="${escape(r.name)}"></div>
    <div class="field-row">
      <div class="field"><label>공항 거리</label><input id="f-distance" value="${escape(r.distance)}"></div>
      <div class="field"><label>그린피 (엔)</label><input id="f-fee" value="${escape(r.fee)}"></div>
    </div>
    <div class="field"><label>노캐디</label><input id="f-caddie" value="${escape(r.caddie)}"></div>
    <div class="field"><label>2인 플레이</label><input id="f-play" value="${escape(r.play)}"></div>
    <div class="field"><label>핵심 특징</label><textarea id="f-features">${escape(r.features)}</textarea></div>
  `, true);
}
function openStayModal(id){
  const r = DATA.stays.find(x=>x.id===id);
  modalCtx={kind:'stay',id};
  showModal('숙박 수정', r.name, `
    <div class="field"><label>숙박명</label><input id="f-name" value="${escape(r.name)}"></div>
    <div class="field-row">
      <div class="field"><label>박수·기간</label><input id="f-nights" value="${escape(r.nights)}"></div>
      <div class="field"><label>위치</label><input id="f-location" value="${escape(r.location)}"></div>
    </div>
    <div class="field"><label>요금 (엔)</label><input id="f-priceJpy" value="${escape(r.priceJpy)}"></div>
    <div class="field"><label>온천 종류</label><input id="f-onsen" value="${escape(r.onsen)}"></div>
    <div class="field"><label>주요 특징</label><textarea id="f-features">${escape(r.features)}</textarea></div>
  `, true);
}
function openRestaurantModal(id){
  const r = DATA.restaurants.find(x=>x.id===id);
  modalCtx={kind:'restaurant',id};
  showModal('맛집 수정', r.name, `
    <div class="field-row">
      <div class="field"><label>일자 (D)</label><input id="f-day" value="${escape(r.day)}"></div>
      <div class="field"><label>날짜</label><input id="f-date" value="${escape(r.date)}"></div>
    </div>
    <div class="field"><label>식당명</label><input id="f-name" value="${escape(r.name)}"></div>
    <div class="field-row">
      <div class="field"><label>장르</label><input id="f-genre" value="${escape(r.genre)}"></div>
      <div class="field"><label>예약</label><input id="f-reserve" value="${escape(r.reserve)}"></div>
    </div>
    <div class="field"><label>추천 메뉴</label><textarea id="f-menu">${escape(r.menu)}</textarea></div>
    <div class="field"><label>1인 예상 (엔)</label><input id="f-price" value="${escape(r.price)}"></div>
  `, true);
}

document.getElementById('modalSave').addEventListener('click',()=>{
  if(!modalCtx)return;
  const str=id=>(document.getElementById(id)?.value||'').trim();
  const num=id=>parseFloat(document.getElementById(id)?.value||0)||0;
  flashSync('dirty');
  const k=modalCtx.kind;
  if(k==='overview'){
    DATA.overview[modalCtx.key]=str('f-val');
  } else if(k==='itinerary'){
    const r=DATA.itinerary.find(x=>x.id===modalCtx.id);
    Object.assign(r,{day:str('f-day'),dow:str('f-dow'),date:str('f-date'),weather:str('f-weather'),morning:str('f-morning'),afternoon:str('f-afternoon'),evening:str('f-evening'),stay:str('f-stay')});
  } else if(k==='cost'){
    const r=DATA.costs.find(x=>x.id===modalCtx.id);
    Object.assign(r,{category:str('f-category'),item:str('f-item'),detail:str('f-detail'),unitPrice:num('f-unitPrice'),count:num('f-count'),note:str('f-note')});
  } else if(k==='course'){
    const r=DATA.courses.find(x=>x.id===modalCtx.id);
    Object.assign(r,{day:str('f-day'),holes:str('f-holes'),name:str('f-name'),distance:str('f-distance'),fee:str('f-fee'),caddie:str('f-caddie'),play:str('f-play'),features:str('f-features')});
  } else if(k==='stay'){
    const r=DATA.stays.find(x=>x.id===modalCtx.id);
    Object.assign(r,{name:str('f-name'),nights:str('f-nights'),location:str('f-location'),priceJpy:str('f-priceJpy'),onsen:str('f-onsen'),features:str('f-features')});
  } else if(k==='restaurant'){
    const r=DATA.restaurants.find(x=>x.id===modalCtx.id);
    Object.assign(r,{day:str('f-day'),date:str('f-date'),name:str('f-name'),genre:str('f-genre'),reserve:str('f-reserve'),menu:str('f-menu'),price:str('f-price')});
  }
  saveData();rerenderAll();closeModal();toast('저장됨','ok');
});
document.getElementById('btnDelete').addEventListener('click',()=>{
  if(!modalCtx||!modalCtx.id)return;
  if(!confirm('삭제하시겠습니까?'))return;
  flashSync('dirty');
  const k=modalCtx.kind, id=modalCtx.id;
  if(k==='cost')DATA.costs=DATA.costs.filter(x=>x.id!==id);
  else if(k==='course')DATA.courses=DATA.courses.filter(x=>x.id!==id);
  else if(k==='stay')DATA.stays=DATA.stays.filter(x=>x.id!==id);
  else if(k==='restaurant')DATA.restaurants=DATA.restaurants.filter(x=>x.id!==id);
  saveData();rerenderAll();closeModal();toast('삭제됨','ok');
});

document.getElementById('fabAdd').addEventListener('click',()=>{
  const active = document.querySelector('.view.active').id;
  if(active==='view-cost'){
    const id = DATA.nextCostId++;
    DATA.costs.push({id,category:'기타',item:'새 항목',detail:'',unitPrice:0,count:1,note:''});
    saveData();renderCost();openCostModal(id);
  } else if(active==='view-food'){
    const id = DATA.nextRestaurantId++;
    DATA.restaurants.push({id,day:'',date:'',name:'새 맛집',genre:'',menu:'',price:'',reserve:''});
    saveData();renderFood();openRestaurantModal(id);
  } else {
    toast('해당 페이지에서는 + 비활성','err');
  }
});

function rerenderAll(){renderDash();renderItinerary();renderCost();renderGolf();renderStay();renderFood();renderChecklist()}

// 백업/복원
document.getElementById('btnExport').addEventListener('click',()=>{
  const blob=new Blob([JSON.stringify(DATA,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=FILE_NAME;
  document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  toast('다운로드 완료','ok');
});
document.getElementById('btnImport').addEventListener('click',()=>document.getElementById('fileImport').click());
document.getElementById('fileImport').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const p=JSON.parse(ev.target.result);if(!p.itinerary)throw new Error('형식 오류');
      if(!confirm('덮어쓰시겠습니까?'))return;
      DATA=p;saveData(true);rerenderAll();bindFx();toast('가져오기 완료','ok');
    }catch(err){toast('실패: '+err.message,'err')}
  };r.readAsText(f,'utf-8');e.target.value='';
});
document.getElementById('btnReset').addEventListener('click',()=>{
  if(!confirm('초기 확정안으로 복원합니다. 계속할까요?'))return;
  DATA=deepClone(window.INITIAL_DATA);saveData(true);rerenderAll();bindFx();toast('초기화 완료','ok');
});

// ============ GitHub Gist ============
function getSyncConfig(){try{return JSON.parse(localStorage.getItem(SYNC_KEY)||'{}')}catch{return{}}}
function setSyncConfig(c){localStorage.setItem(SYNC_KEY,JSON.stringify(c))}
function encodeSyncCode(t,g){return'golfSync:'+btoa(unescape(encodeURIComponent(t+':'+g)))}
function decodeSyncCode(c){if(!c)return null;const m=String(c).trim().match(/^(?:golfSync|dkbiSync|ledgerSync|realestateSync|wolsanSync|retireSync|diabetesSync):(.+)$/);if(!m)return null;try{const r=decodeURIComponent(escape(atob(m[1])));const i=r.indexOf(':');return i<0?null:{token:r.slice(0,i),gistId:r.slice(i+1)}}catch{return null}}
async function ghFetch(u,o,t){o=o||{};o.headers=Object.assign({'Accept':'application/vnd.github+json','Authorization':'token '+t},o.headers||{});const r=await fetch(u,o);if(!r.ok){let m=r.status+' '+r.statusText;try{const j=await r.json();if(j.message)m+=' — '+j.message}catch{};throw new Error(m)}return r.json()}
async function createGist(t,d){return ghFetch('https://api.github.com/gists',{method:'POST',body:JSON.stringify({description:'홋카이도 골프 여행 자동 동기화 (private)',public:false,files:{[GIST_FILENAME]:{content:JSON.stringify(d,null,2)}}})},t)}
async function readGist(t,g){const j=await ghFetch('https://api.github.com/gists/'+encodeURIComponent(g),{},t);const f=j.files&&j.files[GIST_FILENAME];if(!f)throw new Error('파일 없음');let c=f.content;if(f.truncated&&f.raw_url){const r=await fetch(f.raw_url);c=await r.text()}return JSON.parse(c)}
async function updateGist(t,g,d){return ghFetch('https://api.github.com/gists/'+encodeURIComponent(g),{method:'PATCH',body:JSON.stringify({files:{[GIST_FILENAME]:{content:JSON.stringify(d,null,2)}}})},t)}
function setSyncBadge(s){const b=document.getElementById('syncStateBadge');if(!b)return;b.classList.remove('off','on','syncing');if(s==='on'){b.classList.add('on');b.textContent='ON'}else if(s==='syncing'){b.classList.add('syncing');b.textContent='SYNCING'}else{b.classList.add('off');b.textContent='OFF'}}
function setSyncStatusText(s){const e=document.getElementById('syncStatusText');if(e)e.textContent=s}
function setSyncLastTime(d){const e=document.getElementById('syncLastTime');if(!e)return;if(!d){e.textContent='-';return}const di=Date.now()-new Date(d).getTime();if(di<10000)e.textContent='방금 전';else if(di<60000)e.textContent=Math.floor(di/1000)+'초 전';else if(di<3600000)e.textContent=Math.floor(di/60000)+'분 전';else e.textContent=new Date(d).toLocaleString('ko-KR')}
function refreshSyncUI(){const c=getSyncConfig();const s1=document.getElementById('syncStep1'),s2=document.getElementById('syncStep2');if(c.enabled&&c.token&&c.gistId){s1.style.display='none';s2.style.display='block';document.getElementById('syncGistId').textContent=c.gistId.slice(0,8)+'...'+c.gistId.slice(-4);document.getElementById('syncCodeOut').value=encodeSyncCode(c.token,c.gistId);setSyncBadge('on');setSyncLastTime(c.lastSync);flashSync('cloud')}else{s1.style.display='block';s2.style.display='none';setSyncBadge('off')}}
let pushTimer=null,pushInflight=false;
function schedulePush(){setSyncBadge('syncing');setSyncStatusText('업로드 대기 중…');clearTimeout(pushTimer);pushTimer=setTimeout(doPush,PUSH_DEBOUNCE_MS)}
async function doPush(){const c=getSyncConfig();if(!c.enabled||!c.token||!c.gistId)return;if(pushInflight){schedulePush();return}pushInflight=true;try{setSyncBadge('syncing');setSyncStatusText('업로드 중…');flashSync('syncing');await updateGist(c.token,c.gistId,DATA);c.lastSync=new Date().toISOString();setSyncConfig(c);setSyncBadge('on');setSyncStatusText('연결됨');setSyncLastTime(c.lastSync);flashSync('cloud')}catch(e){setSyncBadge('on');setSyncStatusText('실패: '+e.message);toast('업로드 실패: '+e.message,'err')}finally{pushInflight=false}}
let pullTimer=null,pullInflight=false;
async function doPull(silent){const c=getSyncConfig();if(!c.enabled||!c.token||!c.gistId)return;if(pullInflight)return;pullInflight=true;try{if(!silent){setSyncBadge('syncing');setSyncStatusText('확인 중…');flashSync('syncing')}const rem=await readGist(c.token,c.gistId);if(rem&&rem.updatedAt&&rem.updatedAt>(DATA.updatedAt||'')){DATA=rem;saveData(true,{fromRemote:true});rerenderAll();bindFx();if(!silent)toast('변경사항 받음','ok')}c.lastSync=new Date().toISOString();setSyncConfig(c);setSyncBadge('on');setSyncStatusText('연결됨');setSyncLastTime(c.lastSync);flashSync('cloud')}catch(e){setSyncBadge('on');setSyncStatusText('실패: '+e.message);if(!silent)toast('확인 실패: '+e.message,'err')}finally{pullInflight=false}}
function startPullLoop(){clearInterval(pullTimer);pullTimer=setInterval(()=>doPull(true),PULL_INTERVAL_MS)}
function stopPullLoop(){clearInterval(pullTimer);pullTimer=null}
window.addEventListener('focus',()=>{const c=getSyncConfig();if(c.enabled)doPull(true)});
document.getElementById('btnSyncStart').addEventListener('click',async()=>{
  const t=document.getElementById('ghToken').value.trim();const c=document.getElementById('ghSyncCode').value.trim();
  const btn=document.getElementById('btnSyncStart');btn.disabled=true;btn.textContent='연결 중…';
  try{let token,gistId;
    if(c){const d=decodeSyncCode(c);if(!d)throw new Error('형식 오류');token=d.token;gistId=d.gistId;const rem=await readGist(token,gistId);if(rem&&rem.updatedAt&&rem.updatedAt>(DATA.updatedAt||'')){DATA=rem;saveData(true,{fromRemote:true});rerenderAll();bindFx()}}
    else if(t){if(!/^gh[ps]_/.test(t)&&!/^github_pat_/.test(t)){if(!confirm('토큰 형식 비일반. 계속?')){btn.disabled=false;btn.textContent='☁️ 동기화 시작';return}}token=t;const g=await createGist(token,DATA);gistId=g.id}
    else throw new Error('토큰 또는 코드 필요');
    setSyncConfig({enabled:true,token,gistId,lastSync:new Date().toISOString()});
    refreshSyncUI();startPullLoop();toast('동기화 시작됨','ok');
    document.getElementById('ghToken').value='';document.getElementById('ghSyncCode').value='';
  }catch(e){toast('실패: '+e.message,'err')}finally{btn.disabled=false;btn.textContent='☁️ 동기화 시작'}
});
document.getElementById('btnSyncStop').addEventListener('click',()=>{if(!confirm('끄시겠습니까?'))return;setSyncConfig({});stopPullLoop();clearTimeout(pushTimer);refreshSyncUI();flashSync('saved');toast('동기화 꺼짐')});
document.getElementById('btnSyncNow').addEventListener('click',async()=>{await doPush();await doPull()});
document.getElementById('btnCopyCode').addEventListener('click',async()=>{const c=document.getElementById('syncCodeOut').value;try{await navigator.clipboard.writeText(c);toast('복사 완료','ok')}catch{document.getElementById('syncCodeOut').select();document.execCommand('copy');toast('복사 완료','ok')}});
(function bootSync(){const c=getSyncConfig();refreshSyncUI();if(c.enabled&&c.token&&c.gistId){doPull(true);startPullLoop()};setInterval(()=>{const x=getSyncConfig();if(x.enabled&&x.lastSync)setSyncLastTime(x.lastSync)},5000)})();

// 초기 부트
bindFx();
rerenderAll();
if(!getSyncConfig().enabled) flashSync('saved');
