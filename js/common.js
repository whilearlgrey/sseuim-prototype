// 화면 상태, 공통 UI와 등록 및 신청 모달

const app=document.getElementById('app'), layer=document.getElementById('layer');
let page='home', keyword='', kind='', area='', condition='', tab='share', selected=0, mineTab='ceramics', projectTab='projects',
galleryTab='all', galleryKind='', galleryMethod='', galleryPage=1, traceSelected=-1, detailView='main';
const money=v=>Number(v).toLocaleString('ko-KR')+'원';
const photo=(i, alt='')=>'<div role="img" aria-label="'+esc(alt)+'" class="photo" data-i="'+i+'"></div>';
const altPhoto=(i, alt='')=>'<div role="img" aria-label="'+esc(alt)+'" class="photo alternate" data-i="'
+ i+'"></div>';
const colorChips=x=>'<span class="swatches">'+x.swatches.map(c=>'<span class="swatch" style="background:'
+ c+'"></span>').join('')+'</span>';
const card=(x, n)=>'<button class="item material-card" onclick="detail('+n+')"><div class="material-image">'
+ photo(x.i, x.name)+(x.i<6?altPhoto(x.i, x.name+'의 다른 각도'):'')+'</div><div class="between"><span class="titleline">'
+ esc(x.name)+'</span><span class="meta">'+x.status+'</span></div><div class="meta">'+x.weight+'g · '
+ x.area+' · '+x.state+'</div><div class="material-caption">'+colorChips(x)+'<span>'+x.finish+'</span></div></button>';
const section=(title, body, nav)=>'<section class="section"><div class="section-head"><h2>'+title
+ '</h2>'+(nav?'<button class="link" onclick="go(\''+nav+'\')">전체 보기</button>':'')+'</div>'+body
+ '</section>';
let motionObserver;
function animateSections() {
    if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    motionObserver?.disconnect();
    motionObserver=new IntersectionObserver(es=>es.forEach(e=> {
        if(e.isIntersecting) {
            e.target.classList.add('in-view');
            motionObserver.unobserve(e.target)
        }
    }), {
        threshold:0.10
    });
    document.querySelectorAll('.section,.process-strip,.provenance').forEach(el=> {
        el.classList.add('section-reveal');
        motionObserver.observe(el)
    })
}
function closeModal() {
    layer.innerHTML=''
}
function toast(s) {
    layer.innerHTML='<div class="toast">'+s+'</div>';
    setTimeout(closeModal, 2300)
}
function apply(label) {
    layer.innerHTML='<div class="modal-bg"><div class="modal"><div class="between"><h2>'+label+'</h2><button aria-label="닫기" onclick="closeModal()">✕</button></div><p>이 화면은 디자인 프로토타입입니다. 실제 재료 전달이나 신청은 발생하지 않습니다.</p><button class="solid" style="margin-top:20px" onclick="toast(\'신청 화면을 확인했습니다.\')">확인</button></div></div>'
}
function openForm() {
    layer.innerHTML='<div class="modal-bg"><form class="modal" onsubmit="event.preventDefault();toast(\'등록 화면을 확인했습니다.\')"><div class="between"><h2>도자기 등록</h2><button type="button" aria-label="닫기" onclick="closeModal()">✕</button></div><label>도자기 이름<input required placeholder="예: 파란색 머그컵"></label><label>종류<select><option>컵</option><option>그릇</option><option>접시</option><option>화분</option></select></label><label>현재 상태<select><option>정상</option><option>균열</option><option>파손</option></select></label><label>무게(g)<input type="number" min="1" required></label><p class="smallnote">디자인 확인용 양식이며 실제 정보가 저장되지 않습니다.</p><button class="solid" style="margin-top:14px">등록 화면 확인</button></form></div>'
}

// HTML에 삽입되는 텍스트의 특수 문자를 변환한다.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
