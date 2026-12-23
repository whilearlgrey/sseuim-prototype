// 나눔 재료 예시 데이터

const entries = [
    {
        "id": 0,
        "name": "손잡이가 깨진 차콜 머그컵",
        "i": 0,
        "type": "컵",
        "weight": 280,
        "area": "서울",
        "state": "파손",
        "color": "차콜",
        "condition": "손잡이 분리 · 몸체 유지",
        "uses": "모자이크, 화분 장식",
        "status": "나눔 가능",
        "code": "SS-0001",
        "finish": "무광",
        "swatches": [
            "#454545"
        ]
    },
    {
        "id": 1,
        "name": "세이지·화이트 밥그릇 2개",
        "i": 1,
        "type": "그릇",
        "weight": 510,
        "area": "경기",
        "state": "균열",
        "color": "세이지·화이트",
        "condition": "가장자리 균열",
        "uses": "모자이크, 장식 소품",
        "status": "나눔 가능",
        "code": "SS-0002",
        "finish": "유광·반무광",
        "swatches": [
            "#899184",
            "#ede9e1"
        ]
    },
    {
        "id": 2,
        "name": "깨진 오프화이트 접시",
        "i": 2,
        "type": "접시",
        "weight": 340,
        "area": "서울",
        "state": "파손",
        "color": "오프화이트",
        "condition": "큰 조각 2개",
        "uses": "액자, 트레이",
        "status": "나눔 가능",
        "code": "SS-0003",
        "finish": "유광",
        "swatches": [
            "#e8e4db"
        ]
    },
    {
        "id": 3,
        "name": "네이비 이 빠진 국그릇",
        "i": 3,
        "type": "그릇",
        "weight": 390,
        "area": "인천",
        "state": "균열",
        "color": "네이비",
        "condition": "테두리 일부 파손",
        "uses": "모자이크, 화분 장식",
        "status": "나눔 가능",
        "code": "SS-0004",
        "finish": "유광",
        "swatches": [
            "#21344b"
        ]
    },
    {
        "id": 4,
        "name": "사용하지 않는 머그컵 3개",
        "i": 4,
        "type": "컵",
        "weight": 460,
        "area": "경기",
        "state": "정상",
        "color": "더스티 블루·그레이·라일락",
        "condition": "완제품 3개",
        "uses": "그대로 재사용",
        "status": "나눔 가능",
        "code": "SS-0005",
        "finish": "반무광",
        "swatches": [
            "#788b9b",
            "#93918b",
            "#a49aa9"
        ]
    },
    {
        "id": 5,
        "name": "깨진 테라코타 화분",
        "i": 5,
        "type": "화분",
        "weight": 620,
        "area": "서울",
        "state": "파손",
        "color": "테라코타",
        "condition": "큰 조각 여러 개",
        "uses": "정원 장식, 모자이크",
        "status": "나눔 가능",
        "code": "SS-0006",
        "finish": "무유약",
        "swatches": [
            "#a3664f"
        ]
    },
    {
        "id": 6,
        "name": "슬레이트 블루 접시",
        "i": 9,
        "type": "접시",
        "weight": 320,
        "area": "대전",
        "state": "균열",
        "color": "슬레이트 블루",
        "condition": "가장자리 이 빠짐",
        "uses": "코스터, 액자",
        "status": "나눔 가능",
        "code": "SS-0007",
        "finish": "반무광",
        "swatches": [
            "#627b92"
        ]
    },
    {
        "id": 7,
        "name": "스톤 그레이 찻잔 세트",
        "i": 10,
        "type": "컵",
        "weight": 230,
        "area": "서울",
        "state": "파손",
        "color": "스톤 그레이",
        "condition": "찻잔 일부 파손",
        "uses": "펜던트, 액자",
        "status": "나눔 가능",
        "code": "SS-0008",
        "finish": "반무광",
        "swatches": [
            "#8b8781"
        ]
    },
    {
        "id": 8,
        "name": "테라코타 그릇 조각",
        "i": 11,
        "type": "그릇",
        "weight": 270,
        "area": "경기",
        "state": "파손",
        "color": "테라코타",
        "condition": "그릇 조각",
        "uses": "모자이크, 트레이",
        "status": "나눔 가능",
        "code": "SS-0009",
        "finish": "무유약",
        "swatches": [
            "#a3664f"
        ]
    },
    {
        "id": 9,
        "name": "오프화이트 점박이 국그릇",
        "i": 12,
        "type": "그릇",
        "weight": 420,
        "area": "부산",
        "state": "균열",
        "color": "흰색",
        "condition": "테두리 이 빠짐",
        "uses": "모자이크, 장식",
        "status": "나눔 가능",
        "code": "SS-0010",
        "finish": "점박이 유약",
        "swatches": [
            "#e9e7df"
        ]
    },
    {
        "id": 10,
        "name": "무채색·머스터드 도자기 조각",
        "i": 13,
        "type": "조각",
        "weight": 380,
        "area": "서울",
        "state": "파손",
        "color": "차콜·아이보리·머스터드",
        "condition": "작은 조각 여러 개",
        "uses": "장신구, 모자이크",
        "status": "나눔 가능",
        "code": "SS-0011",
        "finish": "혼합",
        "swatches": [
            "#464646",
            "#f0e9dc",
            "#b09a51"
        ]
    },
    {
        "id": 11,
        "name": "더스티 라일락 머그컵",
        "i": 14,
        "type": "컵",
        "weight": 260,
        "area": "인천",
        "state": "정상",
        "color": "보라",
        "condition": "완제품 1개",
        "uses": "그대로 재사용",
        "status": "나눔 가능",
        "code": "SS-0012",
        "finish": "반무광",
        "swatches": [
            "#a99cb0"
        ]
    },
    {
        "id": 12,
        "name": "아이보리 화병 조각",
        "i": 15,
        "type": "화병",
        "weight": 580,
        "area": "대전",
        "state": "파손",
        "color": "아이보리",
        "condition": "몸체 조각 여러 개",
        "uses": "화분 장식, 모자이크",
        "status": "나눔 가능",
        "code": "SS-0013",
        "finish": "유광",
        "swatches": [
            "#e9e5da"
        ]
    },
    {
        "id": 13,
        "name": "세이지·슬레이트 혼합 조각",
        "i": 16,
        "type": "조각",
        "weight": 450,
        "area": "경기",
        "state": "파손",
        "color": "세이지·슬레이트",
        "condition": "다양한 크기의 조각",
        "uses": "모자이크, 트레이",
        "status": "나눔 가능",
        "code": "SS-0014",
        "finish": "혼합",
        "swatches": [
            "#899184",
            "#627b92"
        ]
    }
];
