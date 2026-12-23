// materials 화면 표시
function renderMaterials() {
  app.innerHTML = '<div class="between"><h1>재료 나눔</h1><button class="link" onclick="openForm()">재료 등록하기</button></div><div class="tabs"><button class="'
    +(tab === 'share' ? 'active':'')
    +'" onclick="tab=\'share\';render()">조각 나눔</button><button class="'
    +(tab === 'request' ? 'active':'')
    +'" onclick="tab=\'request\';render()">재료 요청</button></div>'
    +(tab === 'share' ? '<div class="filters"><input id="search" placeholder="찾고 싶은 재료를 검색하세요" value="'+esc(keyword)
    +'" oninput="keyword=this.value;showItems()"><select onchange="kind=this.value;showItems()"><option value="">모든 종류</option>'
    +['컵', '그릇', '접시', '화분', '화병', '조각'].map(v => '<option '+(kind === v ? 'selected':'')+'>'+v+'</option>').join('')
    +'</select><select onchange="area=this.value;showItems()"><option value="">모든 지역</option>'
    +['서울', '경기', '인천', '대전', '부산'].map(v => '<option '+(area === v ? 'selected':'')+'>'+v+'</option>').join('')
    +'</select><select aria-label="상태" onchange="condition=this.value;showItems()"><option value="">모든 상태</option>'
    +['정상', '균열', '파손'].map(v => '<option '+(condition === v ? 'selected':'')+'>'+v+'</option>').join('')
    +'</select><button class="link" onclick="keyword=\'\';kind=\'\';area=\'\';condition=\'\';render()">초기화</button></div><div id="items" class="grid"></div>':projectCards(true));
  if(tab === 'share')showItems()
}

// detail 화면 표시
function renderMaterialDetail() {
  const x = entries[selected];
  app.innerHTML = materialDetail(x)
}

// 재료 색상 및 카드 생성
const colorChips = x => '<span class="swatches">'+x.swatches.map(c => '<span class="swatch" style="background:'+c+'"></span>').join('')+'</span>';
const materialCard = (x, n) => '<button class="item material-card" onclick="detail('+n+')"><div class="material-image">'+photo(x.i, x.name)+(x.i < 6 ? altPhoto(x.i, x.name+'의 다른 각도'):'')
  +'</div><div class="between"><span class="titleline">'
  +esc(x.name)
  +'</span><span class="meta">'
  +x.status
  +'</span></div><div class="meta">'
  +x.weight
  +'g · '
  +x.area
  +' · '
  +x.state
  +'</div><div class="material-caption">'
  +colorChips(x)
  +'<span>'
  +x.finish
  +'</span></div></button>';


// 재료 상세 정보, 사진 전환, 검색 및 필터
function materialDetail(x) {
  return '<button class="link" onclick="go(\'materials\')">재료 나눔 목록</button><div class="detail" style="margin-top:25px"><div class="detail-photo" id="detail-photo">'
    +photo(x.i, x.name)
    +(x.i < 6 ? '<div class="photo-picker"><button class="active" onclick="setMaterialPhoto(false)">대표 사진</button><button onclick="setMaterialPhoto(true)">다른 각도</button></div>':'')
    +'</div><div><div class="between"><span class="meta">'
    +x.code
    +'</span><span class="meta">'
    +x.status
    +'</span></div><h1>'
    +esc(x.name)
    +'</h1><p>'
    +esc(x.condition)
    +'</p><div class="spec">'
    +[
    ['종류', x.type],
    ['상태', x.state],
    ['색상', colorChips(x)+x.color],
    ['표면', x.finish],
    ['중량', x.weight+'g'],
    ['지역', x.area],
    ['전달 방법', '직접 전달 협의'],
    ['상업적 이용', '별도 동의 필요']
  ].map(a => '<div><span>'+a[0]+'</span><span>'+a[1]+'</span></div>').join('')
    +'</div><div class="actions"><button class="solid" onclick="apply(\'나눔 신청\')">나눔 신청하기</button></div></div></div>'
    +(ideas.some(w => w.sources.includes(x.id)) ? section('이 재료의 활용 가능성', '<p style="margin-bottom:18px">'+x.uses+'</p><div class="grid listing">'
    +ideas.map((w, i) => ({w, i})).filter(({w}) => w.sources.includes(x.id)).slice(0, 3).map(({w, i}) => '<button class="item" onclick="selected='+i+';go(\'idea\')">'+photo(w.i, w.name)+'<h3>'+w.name+'</h3><div class="meta">'+(w.method || w.type)+'</div></button>').join('')
    +'</div>'):section('추천 활용', '<p>'+x.uses+'</p>'))
}
function setMaterialPhoto(alt) {
  const x = entries[selected],
    d = document.getElementById('detail-photo');
  d.firstElementChild.outerHTML = alt ? altPhoto(x.i, x.name+'의 다른 각도'):photo(x.i, x.name);
  d.querySelectorAll('.photo-picker button').forEach((b, i) => b.classList.toggle('active', i === Number(alt)))
}
function detail(n) {
  selected = n;
  go('detail')
}
function showItems() {
  const out = entries.map((x, i) => ({x, i})).filter(({x}) => (!keyword || [x.name, x.uses, x.color, x.type].some(v => v.includes(keyword))) && (!kind || x.type === kind) && (!area || x.area === area) && (!condition || x.state === condition));
  document.getElementById('items').innerHTML = out.length ? out.map(({x, i}) => materialCard(x, i)).join(''):'<p>검색 조건에 맞는 재료가 없습니다.</p>'
}
