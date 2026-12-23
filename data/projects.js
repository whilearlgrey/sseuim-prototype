// 공동 제작과 만들기 아이디어 예시. 작품 및 재료 데이터의 번호를 참조한다.
const projects = [
  {
    name:'우리 집 그릇으로 만드는 액자',
    i:6,
    pct:68,
    received:1.36,
    goal:2,
    people:12,
    area:'서울',
    needs:'다양한 색의 접시·컵 조각',
    desc:'서로 다른 집의 그릇을 모아 하나의 모자이크 액자를 만듭니다.'
  },
  {
    name:'동네 조각으로 만드는 원형 거울',
    i:17,
    pct:42,
    received:.84,
    goal:2,
    people:8,
    area:'경기',
    needs:'차콜·화이트·블루 단색 조각',
    desc:'지역에서 모인 도자기 조각을 둥근 거울 둘레에 배치하는 공동 프로젝트입니다.'
  },
  {
    name:'작은 정원을 위한 화분',
    i:20,
    pct:80,
    received:1.6,
    goal:2,
    people:6,
    area:'인천',
    needs:'세이지·화이트 그릇 및 화분 조각',
    desc:'여러 종류의 조각으로 새로운 화분 표면을 완성합니다.'
  },
  {
    name:'도자기 조각으로 만드는 조명',
    i:21,
    pct:25,
    received:.75,
    goal:3,
    people:4,
    area:'서울',
    needs:'밝은색·단색 조각',
    desc:'조각의 색과 질감을 살린 조명 외관을 함께 제작합니다.'
  },
  {
    name:'우리 동네 모자이크 트레이',
    i:24,
    pct:55,
    received:1.1,
    goal:2,
    people:10,
    area:'부산',
    needs:'얇고 작은 다양한 색의 조각',
    desc:'쓰지 않는 접시를 재료로 장식용 트레이를 제작합니다.'
  }
];
const ideas = [
  {
    name:'모자이크 액자',
    i:22,
    type:'장식 소품',
    needs:'접시·그릇 조각, 액자 틀',
    sources:[2, 6, 8],
    steps:['디자인과 재료 색상 선택', '안전하게 가공된 조각을 배치', '공방에서 접착 및 마감']
  },
  {
    name:'조각 거울',
    i:17,
    type:'인테리어',
    needs:'작은 도자기 조각, 거울 틀',
    sources:[6, 10, 13],
    steps:['거울 크기에 맞춰 배치 설계', '색상별 조각 배치', '날카로운 면과 틈을 안전하게 마감']
  },
  {
    name:'장식용 코스터',
    i:18,
    type:'생활 소품',
    needs:'평평한 조각, 받침 틀',
    sources:[6, 8, 10],
    steps:['평평한 재료 선별', '받침에 패턴 배치', '표면 높이와 모서리를 마감']
  },
  {
    name:'펜던트 목걸이',
    i:19,
    type:'장신구',
    needs:'작은 단색 조각, 펜던트 부자재',
    sources:[7, 10],
    steps:['색과 질감이 좋은 조각 선별', '전문 공방에서 가공', '금속 부자재에 고정']
  },
  {
    name:'모자이크 화분',
    i:20,
    type:'인테리어',
    needs:'그릇·화분 조각, 화분 틀',
    sources:[3, 5, 13],
    steps:['화분 표면 디자인 선택', '조각 배치', '방수·모서리 마감']
  },
  {
    name:'장식용 트레이',
    i:24,
    type:'생활 소품',
    needs:'납작한 다양한 조각, 트레이 틀',
    sources:[2, 8, 13],
    steps:['색과 크기에 맞춰 배열', '바탕에 고정', '표면과 가장자리 마감']
  }
];
projects.push({
  name:'생활 도자기 테라조 사이드 테이블',
  i:25,
  pct:56,
  received:2.8,
  goal:5,
  people:9,
  area:'서울',
  needs:'화이트·그레이·차콜 조각',
  desc:'공방에서 도자기 골재를 가공해 새로운 소재로 만드는 가구 프로젝트입니다.'
}, {
  name:'남은 형태로 만드는 벽면 작품',
  i:27,
  pct:35,
  received:1.05,
  goal:3,
  people:6,
  area:'경기',
  needs:'곡면이 남은 큰 조각',
  desc:'다양한 도자기 조각의 원래 입체감을 살린 공동 작품입니다.'
});
ideas.push(...works.filter(w => w.modern).map(w => ({
  name:w.name,
  i:w.i,
  type:w.type,
  needs:w.source.map(i => entries[i].type).filter((v, i, a) => a.indexOf(v) === i).join('·')+' 재료',
  sources:w.source,
  method:w.method,
  steps:w.method === '테라조 재성형' ? ['공방에서 적합한 도자기 재료 선별', '전문 장비로 골재 가공 및 바탕 소재 배합', '성형하고 표면 마감']:w.method === '단일 조각 가공' ? ['형태와 크기가 적합한 조각 선별', '공방에서 조각 가공 및 모서리 연마', '장신구 부자재 결합과 마감']:['사용할 조각과 형태 구상', '공방에서 안전한 구조 결합 또는 배치', '강도와 모서리 확인 및 마감']
})));
