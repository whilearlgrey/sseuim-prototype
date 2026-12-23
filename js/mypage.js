// 개인 도자기 및 참여 기록

function renderMyPage() {
    app.innerHTML='<div class="between"><h1>나의 쓰임</h1><button class="link" onclick="openForm()">도자기 등록하기</button></div><div class="tabs">'
    + [['ceramics', '내 도자기'], ['sharing', '나눔 내역'], ['projects', '참여 프로젝트'], ['stats', '개인 순환 기록'], ['orders', '구매 신청 내역']].map(a=>'<button class="'
    + (mineTab===a[0]?'active':'')+'" onclick="mineTab=\''+a[0]+'\';render()">'+a[1]+'</button>').join('')
    + '</div>'+(mineTab==='ceramics'?'<div class="archive"><div class="grid">'+entries.slice(0, 4).map((x, i)=>'<button class="item" onclick="selected='
    + i+';render()">'+photo(x.i, x.name)+'<div class="titleline">'+x.name+'</div><div class="meta">'
    + (i===0?'작품 제작 중':'보관 중')+'</div></button>').join('')+'</div><aside>'+photo(entries[selected%4].i)
    + '<h2 style="margin-top:15px">'+entries[selected%4].name+'</h2><div class="section" style="margin-top:24px"><h3>조각의 여정</h3><ul class="timeline">'
    + ['도자기 등록', '나눔 승인', '재료 전달', '작품 제작 중', '작품 완성'].map((s, i)=>'<li class="'+(i<3?'done':'')+'">'
    + s+'<span class="meta">'+(i<3?'등록 완료':i===3?'진행 중':'예정')+'</span></li>').join('')+'</ul></div></aside></div>':mineTab==='stats'?'<div class="metrics"><div><span class="meta">재사용 중량</span><strong>0.9kg</strong></div><div><span class="meta">수리 완료</span><strong>2건</strong></div><div><span class="meta">참여 작품</span><strong>1점</strong></div><div><span class="meta">나눔 참여</span><strong>3회</strong></div></div>':mineTab==='projects'?feature():mineTab==='orders'?orderList():'<div class="empty">나눔 신청 및 제공 내역을 확인하는 공간입니다.</div>')
}
