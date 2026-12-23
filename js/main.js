// home 화면 표시
function renderHome() {
  app.innerHTML = '<div class="home-intro"><div><h1>다시 쓰일 수 있도록.</h1><p>쓰지 않는 도자기와 필요한 사람을 잇고, 그 다음 모습을 함께 만들어갑니다.</p></div><button class="link" onclick="openForm()">도자기 등록하기</button></div><div class="immersive-hero"><img class="main-visual" src="images/main/hero-color.png" alt="일상 도자기와 조각에서 새로운 가구, 조명, 조형 작품으로 이어지는 모습"></div>'
    +section('재료 나눔', '<div class="home-materials"><div class="grid">'+entries.slice(0, 3).map(materialCard).join('')+'</div></div>', 'materials')
    +section('함께 만들기', feature()+processStrip(), 'projects')
}

// 현재 메뉴, 검색 조건 및 선택한 항목 등 화면 상태
const app = document.getElementById('app'),
  layer = document.getElementById('layer');
let page = 'home',
  keyword = '',
  kind = '',
  area = '',
  condition = '',
  tab = 'share',
  selected = 0,
  mineTab = 'ceramics',
  projectTab = 'projects',
  galleryTab = 'all',
  galleryKind = '',
  galleryMethod = '',
  galleryPage = 1,
  traceSelected = -1;


// 공통 HTML 생성, 금액 표시, 화면 이동 함수
const money = v => Number(v).toLocaleString('ko-KR')+'원';
const photo = (i, alt = '') => '<div role="img" aria-label="'+esc(alt)+'" class="photo" data-i="'+i+'"></div>';
const altPhoto = (i, alt = '') => '<div role="img" aria-label="'+esc(alt)+'" class="photo alternate" data-i="'+i+'"></div>';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const section = (title, body, nav) => '<section class="section"><div class="section-head"><h2>'+title+'</h2>'+(nav ? '<button class="link" onclick="go(\''+nav+'\')">전체 보기</button>':'')+'</div>'+body
  +'</section>';
function go(p) {
  traceSelected = -1;
  page = p;
  app.classList.toggle("home-page", p === "home");
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.nav === p || (p === 'detail' && b.dataset.nav === 'materials') || (p === 'artwork' && b.dataset.nav === 'gallery') || ((p === 'idea' || p === 'project') && b.dataset.nav === 'projects')));
  render();
  animateSections();
  window.scrollTo(0, 0)
}

// 현재 메뉴에 맞는 화면 함수 실행
function render() {
  const renderers = {
    home: renderHome,
    materials: renderMaterials,
    detail: renderMaterialDetail,
    projects: renderProjects,
    project: renderProjectDetail,
    idea: renderIdeaDetail,
    gallery: renderGallery,
    artwork: renderArtworkDetail,
    mine: renderMyPage,
    stats: renderStatistics
  };
  renderers[page]?.();
}

// 스크롤에 따라 섹션을 부드럽게 표시
function processStrip() {
  return '<div class="process-strip"><div>'+altPhoto(6, '다양한 생활 도자기 조각 모으기')+'<span>재료 모으기</span></div><div>'+altPhoto(7, '색과 질감이 다른 조각을 액자 위에 붙이는 과정')
    +'<span>함께 만들기</span></div><div>'
    +altPhoto(8, '다양한 도자기 조각으로 완성된 액자')
    +'<span>새로운 쓰임</span></div></div>'
}
let motionObserver;
function animateSections() {
  if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  motionObserver?.disconnect();
  motionObserver = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting) {
      e.target.classList.add('in-view');
      motionObserver.unobserve(e.target)
    }
  }), {threshold:0.10});
  document.querySelectorAll('.section,.process-strip,.provenance').forEach(el => {
    el.classList.add('section-reveal');
    motionObserver.observe(el)
  })
}

// 공통 모달, 알림 및 신청 화면
function closeModal() {
  layer.innerHTML = ''
}
function toast(s) {
  layer.innerHTML = '<div class="toast">'+s+'</div>';
  setTimeout(closeModal, 2300)
}
function apply(label) {
  layer.innerHTML = '<div class="modal-bg"><div class="modal"><div class="between"><h2>'+label
    +'</h2><button aria-label="닫기" onclick="closeModal()">✕</button></div><p>이 화면은 디자인 프로토타입입니다. 실제 재료 전달이나 신청은 발생하지 않습니다.</p><button class="solid" style="margin-top:20px" onclick="toast(\'신청 화면을 확인했습니다.\')">확인</button></div></div>'
}

// 최초 접속 시 메인 화면 표시
go('home')
