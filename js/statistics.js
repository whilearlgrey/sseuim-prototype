// stats 화면 표시
function renderStatistics() {
  app.innerHTML = '<h1>순환 기록</h1><p style="margin:12px 0 32px">확인된 활용 결과를 기록합니다.</p>'+metrics()
    +section('재료 활용 현황', '<div class="detail"><div class="chart">'
    +[['수령', receivedTotal, 100], ['재사용', totalReuse, reuseRate], ['보관', storedTotal, 100-reuseRate]].map(a => '<div class="rowchart"><span>'+a[0]+'</span><div class="bar"><span style="width:'+a[2]+'%"></span></div><span>'+a[1]+'kg</span></div>').join('')
    +'<p>재료 재사용률: '
    +reuseRate
    +'%</p></div>'
    +photo(2)
    +'</div>')
    +section('ESG 활동 지표', '<div class="grid"><div><h2>E 환경</h2><p>실제 재사용 중량 '+totalReuse+'kg</p><p>수리 완료 38건</p></div><div><h2>S 사회</h2><p>참여자 128명</p><p>완성 작품 '+works.length
    +'점</p></div><div><h2>G 운영</h2><p>재료 활용 기록 및 동의 관리</p><p>활용 이력 확인</p></div></div><p class="smallnote">화면 확인용 가상 데이터입니다. 탄소 절감량 등 추정값은 포함하지 않습니다.</p>')
}

// 예시 작품 데이터로 재사용 중량 및 순환 비율 계산
const totalReuse = +(works.reduce((sum, w) => sum+w.weight, 0) / 1000).toFixed(1),
  receivedTotal = +(totalReuse / 0.689).toFixed(1),
  storedTotal = +(receivedTotal-totalReuse).toFixed(1),
  reuseRate = +(totalReuse / receivedTotal * 100).toFixed(1);
function metrics() {
  return '<div class="metrics"><div><span class="meta">실제 재사용 중량</span><strong>'+totalReuse
    +'kg</strong></div><div><span class="meta">수리 완료</span><strong>38건</strong></div><div><span class="meta">완성 작품</span><strong>'
    +works.length
    +'점</strong></div><div><span class="meta">참여자</span><strong>128명</strong></div></div>'
}
