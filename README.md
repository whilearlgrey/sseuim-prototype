# 쓰임 (SSEUIM)

**쓰지 않는 도자기와 필요한 사람을 잇습니다.**

파손되거나 사용하지 않는 도자기를 나눔, 수리, 공동 제작, 작품 전시로 연결하는 ESG 자원 순환 플랫폼의 웹 디자인 프로토타입입니다.

## 웹 프로토타입

[쓰임 (SSEUIM) 바로가기](https://whilearlgrey.github.io/sseuim-prototype/)

## 개발 목적

도자기를 나누는 것에서 끝나지 않고, 제공한 재료가 새로운 작품으로 이어지는 과정을 확인하도록 설계했습니다. 공방과 작가의 재료 요청과 일반 사용자의 재료 제공을 양방향으로 연결하고, 실제 사용량과 이용 동의를 기록하는 서비스로 개발할 예정입니다.

## 주요 화면

- **재료 나눔**: 조각 나눔 및 재료 요청, 검색·종류·지역·상태 필터, 상세 정보
- **함께 만들기**: 공동 프로젝트, 만들기 아이디어 및 필요한 재료
- **작품 전시·구매**: 제작 방식·작품 유형 필터, 페이지 이동, 원재료의 연결, 구매 신청
- **나의 쓰임**: 내 도자기, 조각의 여정, 참여 프로젝트, 개인 순환 기록, 구매 신청 내역
- **순환 기록**: 재사용 중량, 작품 수 등 ESG 활동 지표

## 기술 구성

HTML5, CSS3, JavaScript(ES6+), 브라우저 localStorage. 별도 라이브러리나 빌드 과정은 없습니다.

## 파일 구조와 역할

```text
sseuim-prototype/
├── index.html
├── css/
│   ├── common.css
│   ├── layout.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── materials.js
│   ├── projects.js
│   ├── artworks.js
│   ├── mypage.js
│   └── statistics.js
├── data/
│   ├── materials.js
│   ├── projects.js
│   └── artworks.js
├── images/
│   ├── main/
│   ├── materials/
│   └── artworks/
├── .nojekyll
└── README.md
```

| 경로 | 역할 |
| --- | --- |
| index.html | 공통 페이지 골격과 CSS 및 JS 연결 |
| css/common.css | 공통 색상, 글꼴, 헤더 및 기본 텍스트 스타일 |
| css/layout.css | 공통 카드, 그리드, 상세 화면 및 모달 레이아웃 |
| css/pages.css | 개별 페이지, 사진 구성, 페이지별 반응형 스타일 |
| css/responsive.css | 최종 모바일 작품 목록 및 페이지 이동 보정 |
| js/main.js | 화면 이동, 상태 관리, 공통 함수, 초기 실행 |
| js/materials.js | 재료 나눔, 검색·필터, 상세 화면 |
| js/projects.js | 프로젝트와 만들기 아이디어 |
| js/artworks.js | 작품 목록, 필터, 페이지 이동, 원재료 연결, 구매 신청 |
| js/mypage.js | 내 도자기, 조각의 여정, 등록 양식 및 구매 신청 내역 |
| js/statistics.js | 재사용 중량 및 ESG 지표의 표시 |
| data/materials.js | 예시 재료 정보 |
| data/projects.js | 예시 프로젝트 및 제작 아이디어 |
| data/artworks.js | 예시 작품, 제작 방식 및 재료 정보 |
| images/ | 메인, 재료, 작품 이미지 (여러 사진이 묶인 원본 이미지 포함) |
| .nojekyll | GitHub Pages 정적 파일 배포용 |

화면별 반응형 스타일 일부는 원래 적용 순서를 바꾸지 않기 위해 pages.css 안에 함께 유지합니다. CSS는 common → layout → pages → responsive 순서로 연결합니다. 데이터는 materials → artworks → projects 순서로 읽은 후 기능별 스크립트를 읽고 main.js를 실행합니다.

## 실행 방법

1. 프로젝트 폴더를 내려받습니다.
2. index.html을 브라우저에서 열거나 VS Code의 Live Server를 사용합니다.
3. 로컬 서버를 이용하려면 프로젝트 폴더에서 다음 명령을 실행합니다.

```bash
python -m http.server 8000
```

브라우저에서 http://localhost:8000 으로 접속합니다.

## GitHub Pages 배포

기존 저장소의 main 브랜치 루트에 index.html, css/, js/, data/, images/, README.md, .nojekyll을 배치합니다. 저장소의 Settings → Pages에서 Deploy from a branch, main, / (root) 설정을 유지합니다.

## 구현 범위

이 프로젝트는 정적 디자인 프로토타입입니다. 재료·프로젝트·작품 및 ESG 수치는 시연용 데이터이며 실제 수령, 결제, 재료 등록, 회원 관리, 서버 저장은 구현하지 않았습니다. 구매 신청 번호만 브라우저의 localStorage에 저장됩니다.

## 향후 개발 방향

- Java, Spring Boot / Spring MVC, JSP, Spring JDBC, MySQL 기반 서비스 개발
- 회원 인증·권한 관리, 도자기 등록·수정·삭제 및 나눔 신청·승인
- 원본 도자기–재료–작품의 연결, 실제 사용량 검증 및 진행 이력 저장
- 검증된 환경·사회·운영 성과 집계 및 투명한 결과 공개

## 프로젝트 정보

한양여자대학교 소프트웨어융합과 과제용 웹 프로토타입 · 2026년 12월
