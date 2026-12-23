// gallery 화면 표시
function renderGallery() {
  app.innerHTML = '<div class="between"><h1>작품 전시</h1><span class="meta">재료가 새로운 쓰임으로 이어진 결과</span></div><div class="tabs"><button class="'+(galleryTab === 'all' ? 'active':'')
    +'" onclick="galleryTab=\'all\';galleryPage=1;render()">전체 작품</button><button class="'
    +(galleryTab === 'sale' ? 'active':'')
    +'" onclick="galleryTab=\'sale\';galleryPage=1;render()">구매 가능</button></div>'
    +galleryTools()
    +'<div id="gallery-items">'
    +gallery()
    +'</div>'
}

// artwork 화면 표시
function renderArtworkDetail() {
  const w = works[selected];
  app.innerHTML = artworkDetail(w)
}

// 작품 유형·제작 방법·판매 상태 필터와 페이지 이동
function galleryTools() {
  return '<div class="gallery-tools" id="gallery-toolbar"><span id="gallery-count" class="meta">'+filteredWorks().length
    +'개 작품</span><div><select aria-label="작품 유형" onchange="galleryKind=this.value;galleryPage=1;updateGallery()"><option value="">모든 유형</option>'
    +[...new Set(works.map(w => w.type))].map(v => '<option value="'+v+'" '+(galleryKind === v ? 'selected':'')+'>'+v+' ('+works.filter(w => w.type === v && (galleryTab !== 'sale' || w.sale)).length+')</option>').join('')
    +'</select> <select aria-label="제작 방식" onchange="galleryMethod=this.value;galleryPage=1;updateGallery()"><option value="">모든 제작 방식</option>'
    +[...new Set(works.map(w => w.method))].map(v => '<option '+(galleryMethod === v ? 'selected':'')+'>'+v+'</option>').join('')
    +'</select><button class="clear-filters" onclick="galleryKind=\'\';galleryMethod=\'\';galleryPage=1;render()">초기화</button></div></div>'
}
function filteredWorks() {
  return works.map((w, i) => ({w, i})).filter(({w}) => (galleryTab !== 'sale' || w.sale) && (!galleryKind || w.type === galleryKind) && (!galleryMethod || w.method === galleryMethod)).sort((a, b) => {
    const order = o => o.w.extra ? (galleryKind ? o.i:((Math.floor(o.w.rank / 11)-o.w.rank % 11 % 5+5) % 5) * 11+o.w.rank % 11):100+o.i;
    return order(a)-order(b)
  })
}
function updateGallery() {
  document.getElementById('gallery-items').innerHTML = gallery();
  document.getElementById('gallery-count').textContent = filteredWorks().length+'개 작품'
}
function setGalleryPage(n) {
  galleryPage = n;
  updateGallery();
  document.getElementById('gallery-toolbar').scrollIntoView({block:'start', behavior:'instant'})
}
function gallery() {
  const list = filteredWorks(),
    size = 12,
    pages = Math.ceil(list.length / size);
  galleryPage = Math.min(galleryPage, Math.max(1, pages));
  const pagination = pages > 1 ? '<div class="gallery-pagination" role="navigation" aria-label="작품 목록 페이지"><button '+(galleryPage === 1 ? 'disabled':'')+' onclick="setGalleryPage('+(galleryPage-1)
    +')">이전</button>'
    +Array.from({length:pages}, (_, i) => '<button '+(galleryPage === i+1 ? 'class="active" aria-current="page"':'')+' onclick="setGalleryPage('+(i+1)+')">'+(i+1)+'</button>').join('')
    +'<button '
    +(galleryPage === pages ? 'disabled':'')
    +' onclick="setGalleryPage('
    +(galleryPage+1)
    +')">다음</button></div>':'';
  return list.length ? '<div class="grid listing gallery-list">'
    +list.slice((galleryPage-1) * size, galleryPage * size).map(({w, i}) => '<button class="item" onclick="selected='+i+';go(\'artwork\')"><div class="work-visual">'+photo(w.i, w.name)+'<div class="hover-source">'+processPhoto(w)
    +'<span>사용 재료 · '
    +w.method
    +'</span></div></div><div class="between"><h3>'
    +w.name
    +'</h3><span class="meta">'
    +(w.sale ? '구매 가능':'전시 전용')
    +'</span></div><div class="meta">'
    +w.shop
    +' · '
    +w.type
    +'</div><div class="reuse-method">'
    +w.method
    +'</div>'
    +(w.sale ? '<div class="work-price">'+money(w.price)+'</div>':'')
    +'</button>').join('')
    +'</div>'
    +pagination:'<div class="empty">조건에 맞는 작품이 없습니다.</div>'
}

// 작품 상세 이미지, 원재료 연결 및 작품별 사용 중량
function lifePhoto(w) {
  return '<div class="photo '+(w.modern ? 'life':'life-old')+'" data-pos="'+w.life+'" role="img" aria-label="'+esc(w.extra ? w.type:w.name)+'의 공간 연출 참고 이미지"></div>'
}
function processPhoto(w) {
  if(w.extra)return '<div class="photo process-new" data-pos="'+w.processIndex+'" role="img" aria-label="'+esc(w.method)+'의 재료 가공 참고 이미지"></div>';
  return w.modern || w.method !== '조각 배열' ? '<div class="photo process-new" data-pos="'+(w.modern ? w.life:({ '테라조 재성형':0, '구조 결합':1, '단일 조각 가공':3 }[w.method] || 0))+'" role="img" aria-label="'+esc(w.method)
    +'에 활용된 재료 예시"></div>':altPhoto(6, '사용된 조각 재료 예시')
}
function artworkDetail(w) {
  return '<button class="link" onclick="go(\'gallery\')">작품 목록</button><div class="detail" style="margin-top:25px"><div class="detail-photo" id="artwork-photo">'
    +photo(w.i, w.name)
    +'<div class="photo-picker"><button class="active" onclick="setArtworkPhoto(false)">작품 사진</button><button onclick="setArtworkPhoto(true)">'
    +(w.extra ? '유형별 연출 참고':'공간 연출')
    +'</button></div></div><div><div class="meta">'
    +w.shop
    +' · '
    +(w.sale ? '구매 가능':'전시 전용')
    +'</div><h1>'
    +w.name
    +'</h1><p style="margin:12px 0">'
    +w.description
    +'</p>'
    +(w.sale ? '<p class="price">'+money(w.price)+'</p>':'')
    +'<div class="spec"><div><span>제작 방식</span><span>'
    +w.method
    +'</span></div><div><span>원재료 종류</span><span>'
    +w.source.length
    +'종</span></div><div><span>재사용 중량</span><span>'
    +w.weight.toLocaleString()
    +'g</span></div><div><span>작품 유형</span><span>'
    +w.type
    +'</span></div>'
    +(w.sale ? '<div><span>상업적 활용 동의</span><span>확인 완료 (가상)</span></div><div><span>판매 수익</span><span>작가 제작비 및 후속 순환 활동</span></div>':'')
    +'</div>'
    +(w.sale ? '<button class="solid" style="margin-top:22px" onclick="purchase('+selected+')">구매 신청하기</button><p class="smallnote">시연용 작품과 가격입니다. 실제 결제는 발생하지 않습니다.</p>':'')
    +'</div></div>'
    +section('조각의 연결', '<div id="trace-panel">'+traceFlow(w)+'</div>')
    +section('생활 속 쓰임', '<div class="artwork-life">'+lifePhoto(w)+'<div><h2>'+w.name+'</h2><p>'+w.description+'</p><p class="smallnote">'
    +(w.extra ? '동일 유형의 공간 연출 참고 이미지 · 해당 작품과는 다른 제품입니다.':'공간 연출 참고 이미지 · 작품의 세부 형태는 다를 수 있습니다.')
    +'</p></div></div>')
}
function setArtworkPhoto(life) {
  const w = works[selected],
    d = document.getElementById('artwork-photo');
  d.firstElementChild.outerHTML = life ? lifePhoto(w):photo(w.i, w.name);
  d.querySelectorAll('.photo-picker button').forEach((b, i) => b.classList.toggle('active', i === Number(life)))
}
function sourceWeight(w, i) {
  const fractions = w.source.length === 2 ? [.55, .45]:[.42, .33, .25];
  return i === w.source.length-1 ? w.weight-fractions.slice(0, i).reduce((sum, f) => sum+Math.round(w.weight * f), 0):Math.round(w.weight * fractions[i])
}
function archiveName(x) {
  return x.color+' '+x.type+' 재료 묶음'
}
function traceFlow(w) {
  const active = traceSelected;
  return '<div class="between" style="margin-bottom:0"><p>원재료를 선택해 작품에 사용된 중량을 확인하세요.</p><button class="link" onclick="selectTrace(-1)">전체 재료</button></div><div class="trace-flow"><div class="trace-column"><div class="trace-label">기존 도자기</div>'
    +w.source.map((entry, i) => {
    const x = entries[entry];
    return '<button aria-pressed="'+(active === i)+'" class="trace-source '+(active === i ? 'is-active':active >= 0 ? 'is-dim':'')+'" onclick="selectTrace('+i+')">'
      +photo(x.i, archiveName(x))
      +'<span><strong>'
      +archiveName(x)
      +'</strong><small>AR-'
      +String(selected+1).padStart(2, '0')
      +'-'
      +String(i+1).padStart(2, '0')
      +' · '
      +sourceWeight(w, i).toLocaleString()
      +'g</small></span></button>'
  }).join('')
    +'</div><div class="trace-join"></div><div class="trace-column trace-middle"><div class="trace-label">재료 가공 · '
    +w.method
    +'</div>'
    +processPhoto(w)
    +'<div class="meta">'
    +(active < 0 ? '전체 재료':archiveName(entries[w.source[active]]))
    +'</div></div><div class="trace-join"></div><div class="trace-column trace-result"><div class="trace-label">완성 작품</div>'
    +photo(w.i, w.name)
    +'<div class="titleline">'
    +w.name
    +'</div><div class="meta">'
    +w.shop
    +'</div></div></div><div class="trace-summary"><p>'
    +(active < 0 ? '전체 재사용 중량':'선택 원재료 사용 중량')
    +'</p><strong>'
    +(active < 0 ? w.weight:sourceWeight(w, active)).toLocaleString()
    +'g</strong></div><p class="trace-note">완성 작품에 사용된 재료 묶음의 가상 아카이브 기록이며, 현재 나눔 목록의 개별 도자기와는 별개입니다.</p>'
}
function selectTrace(i) {
  traceSelected = i;
  document.getElementById('trace-panel').innerHTML = traceFlow(works[selected])
}

// 구매 신청 예시: 브라우저 로컬 저장소에 신청 번호만 보관
let orderIds = [];
try {
  orderIds = JSON.parse(localStorage.getItem('sseuim-demo-orders') || '[]')
}catch {
}
function purchase(i) {
  const w = works[i];
  layer.innerHTML = '<div class="modal-bg"><div class="modal"><div class="between"><h2>구매 신청</h2><button aria-label="닫기" onclick="closeModal()">✕</button></div>'+photo(w.i, w.name)
    +'<h3 style="margin-top:14px">'
    +w.name
    +'</h3><div class="spec"><div><span>작품 가격</span><span>'
    +money(w.price)
    +'</span></div><div><span>배송</span><span>작가와 협의</span></div><div><span>구매 신청 유형</span><span>시연용</span></div></div><p class="smallnote">실제 결제, 배송, 판매자 연락 없이 구매 신청 흐름만 확인합니다.</p><button class="solid" style="margin-top:20px" onclick="confirmOrder('
    +i
    +')">구매 신청 확인</button></div></div>'
}
function confirmOrder(i) {
  if(!orderIds.includes(i))orderIds.push(i);
  try {
    localStorage.setItem('sseuim-demo-orders', JSON.stringify(orderIds))
  }catch {
  }toast('시연용 구매 신청이 저장되었습니다.')
}
