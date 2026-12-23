// projects 화면 표시
function renderProjects() {
  app.innerHTML = '<h1>함께 만들기</h1><div class="tabs"><button class="'+(projectTab === 'projects' ? 'active':'')
    +'" onclick="projectTab=\'projects\';render()">공동 프로젝트</button><button class="'
    +(projectTab === 'ideas' ? 'active':'')
    +'" onclick="projectTab=\'ideas\';render()">만들기 아이디어</button></div>'
    +(projectTab === 'projects' ? projectCards(false):ideaCards())
}

// project 화면 표시
function renderProjectDetail() {
  const w = projects[selected];
  app.innerHTML = '<button class="link" onclick="go(\'projects\')">공동 프로젝트 목록</button><div class="detail" style="margin-top:25px">'+photo(w.i, w.name)
    +'<div><div class="meta">재료 모집 중 · '
    +w.area
    +'</div><h1>'
    +w.name
    +'</h1><p>'
    +w.desc
    +'</p><div class="spec"><div><span>필요한 재료</span><span>'
    +w.needs
    +'</span></div><div><span>참여 인원</span><span>'
    +w.people
    +'명</span></div><div><span>모집 현황</span><span>'
    +w.received
    +' / '
    +w.goal
    +'kg</span></div><div><span>작품 활용 계획</span><span>완성 후 전시 · 판매 시 별도 동의</span></div></div><div class="bar"><span style="width:'
    +w.pct
    +'%"></span></div><button class="solid" onclick="apply(\'프로젝트 참여\')">재료 제공 및 참여 신청</button></div></div>'
    +(selected === 0 ? section('제작 과정 예시', processStrip()):'')
}

// idea 화면 표시
function renderIdeaDetail() {
  const w = ideas[selected];
  app.innerHTML = '<button class="link" onclick="projectTab=\'ideas\';go(\'projects\')">만들기 아이디어 목록</button><div class="detail" style="margin-top:25px">'+photo(w.i, w.name)
    +'<div><h1>'
    +w.name
    +'</h1><p>'
    +w.type
    +' · 제작 아이디어</p><div class="spec"><div><span>필요한 재료</span><span>'
    +w.needs
    +'</span></div></div><h2 style="margin-top:24px">만드는 흐름</h2><ol class="steps">'
    +w.steps.map(x => '<li>'+x+'</li>').join('')
    +'</ol><p class="smallnote">파손된 도자기는 전문 공방에서 안전하게 가공하고 마감한 재료를 사용하는 것을 권장합니다. 식품용 여부는 별도로 확인해야 합니다.</p></div></div>'
    +section('활용할 수 있는 재료', '<div class="grid">'+w.sources.map(i => materialCard(entries[i], i)).join('')+'</div>', 'materials')
}

// 홈 추천 프로젝트, 공동 프로젝트 및 아이디어 카드
function feature() {
  return '<div class="feature">'+photo(6, '일상 접시 조각으로 액자를 만드는 과정')
    +'<div><div class="meta">재료 모집 중</div><h2>우리 집 그릇으로 만드는 액자</h2><p style="margin:10px 0 25px">서로 다른 집에서 사용하던 그릇의 색과 질감을 모아 하나의 액자를 만듭니다.</p><div class="between" style="margin-bottom:0"><span>68%</span><span class="meta">1.36 / 2kg</span></div><div class="bar"><span style="width:68%"></span></div><button class="link" style="margin-top:15px" onclick="selected=0;go(\'project\')">프로젝트 자세히 보기</button></div></div>'
}
function projectCards(request = false) {
  return '<div class="grid listing">'
    +projects.map((w, i) => '<button class="item" onclick="selected='+i+';go(\'project\')">'+photo(w.i, w.name)+'<div class="meta">'+w.area+' · 모집 중</div><h3>'+w.name
    +'</h3><p class="meta">'
    +w.needs
    +'</p><div class="bar"><span style="width:'
    +w.pct
    +'%"></span></div><div class="between"><span class="meta">'
    +w.received
    +' / '
    +w.goal
    +'kg</span><span class="meta">'
    +w.pct
    +'%</span></div></button>').join('')
    +'</div>'
}
function ideaCards() {
  return '<div class="grid listing">'
    +ideas.map((w, i) => '<button class="item" onclick="selected='+i+';go(\'idea\')">'+photo(w.i, w.name)+'<h3>'+w.name+'</h3><div class="meta">'+w.type+' · '+w.needs+'</div></button>').join('')
    +'</div>'
}
