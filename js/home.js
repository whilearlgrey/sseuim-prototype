// 메인 화면과 제작 과정

function renderHome() {
    app.innerHTML='<div class="home-intro"><div><h1>다시 쓰일 수 있도록.</h1><p>쓰지 않는 도자기와 필요한 사람을 잇고, 그 다음 모습을 함께 만들어갑니다.</p></div><button class="link" onclick="openForm()">도자기 등록하기</button></div><div class="immersive-hero"><img class="main-visual" src="hero-color.png" alt="일상 도자기와 조각에서 새로운 가구, 조명, 조형 작품으로 이어지는 모습"></div>'
    + section('재료 나눔', '<div class="home-materials"><div class="grid">'+entries.slice(0, 3).map(card).join('')
    + '</div></div>', 'materials')+section('함께 만들기', feature()+processStrip(), 'projects')
}
function processStrip() {
    return '<div class="process-strip"><div>'+altPhoto(6, '다양한 생활 도자기 조각 모으기')+'<span>재료 모으기</span></div><div>'
    + altPhoto(7, '색과 질감이 다른 조각을 액자 위에 붙이는 과정')+'<span>함께 만들기</span></div><div>'+altPhoto(8, '다양한 도자기 조각으로 완성된 액자')
    + '<span>새로운 쓰임</span></div></div>'
}
function feature() {
    return '<div class="feature">'+photo(6, '일상 접시 조각으로 액자를 만드는 과정')+'<div><div class="meta">재료 모집 중</div><h2>우리 집 그릇으로 만드는 액자</h2><p style="margin:10px 0 25px">서로 다른 집에서 사용하던 그릇의 색과 질감을 모아 하나의 액자를 만듭니다.</p><div class="between" style="margin-bottom:0"><span>68%</span><span class="meta">1.36 / 2kg</span></div><div class="bar"><span style="width:68%"></span></div><button class="link" style="margin-top:15px" onclick="selected=0;go(\'project\')">프로젝트 자세히 보기</button></div></div>'
}
function oldGallery() {
    return '<div class="workgrid">'+works.map((w, i)=>'<button class="item" onclick="selected='+i+';go(\'artwork\')">'
    + photo(w.i, w.name)+'<h3>'+w.name+'</h3><div class="meta">'+w.info+'</div></button>').join('')+'</div>'
}
