# 바스바구니(BAthBAGUNI) 공식 홈페이지

K-SPA & SHOWER TOOLS · 여러 브랜드의 샤워·목욕 도구를 부위·목적별로 모아 비교하는 편집숍

- 만드는 도구: [Eleventy](https://www.11ty.dev/) (정적 사이트, 모든 본문이 HTML에 그대로 들어감)
- 내용 수정: [Pages CMS](https://app.pagescms.org) (GitHub 계정으로 로그인, 설정은 `.pages.yml`)
- 배포: Netlify (GitHub에 저장되면 자동 배포, 설정은 `netlify.toml`)

## 폴더 구조

```
.pages.yml                ← Pages CMS 관리자 메뉴 설정
netlify.toml              ← Netlify 빌드 설정
eleventy.config.js        ← 사이트 빌드 설정
src/
  _data/                  ← CMS에서 고치는 공통 정보(JSON)
    site.json             ← 브랜드명·소개·연락처·스토어·인스타·도메인 (한 곳에서 관리)
    siteUrl.js            ← 사이트 주소 결정 (CMS 도메인 → 없으면 Netlify 주소)
    zones.json            ← 7개 사용 목적 존
    categories.json       ← 10개 카테고리
    pillars.json          ← 6대 가치 · 3단 가격 존
    faq.json              ← 자주 묻는 질문
    pages.json            ← 페이지별 검색 제목·설명
  brands/                 ← 입점 브랜드 1개 = 파일 1개 (CMS '입점 브랜드' 메뉴)
  products/               ← 상품 1개 = 파일 1개 (CMS '상품' 메뉴, 브랜드 선택)
  gifts/                  ← 기프트 세트 1개 = 파일 1개
  guides/                 ← 가이드·브랜드 소식 글
  assets/brand/logo.jpg   ← 로고
  assets/uploads/         ← CMS에서 올린 사진이 저장되는 곳
  _includes/layouts/      ← 페이지 틀 (3단계에서 디자인)
```

## 페이지 주소 (계획)

| 페이지 | 주소 |
|---|---|
| 홈 | `/` |
| 샤워 도구 전체보기 | `/tools/` |
| 샤워 루틴 & 사용 가이드 | `/guide/` |
| 기프트 · K-스파 기념품 | `/gift/` |
| 브랜드 스토리 · FAQ | `/about/` |

## 운영 원칙

- 모든 상품은 바스바구니 스토어 한 곳에서 판매합니다. 공개 문구에 다른 회사(유통사) 이름은 쓰지 않습니다. 광고·협찬 노출은 없습니다.
- 입점 브랜드는 `브랜드명·로고·사진 사용 허락 받음`을 확인한 뒤 공개하세요.
- 상품·세트·가이드·FAQ는 **`사이트에 공개`를 켠 것만** 홈페이지에 나옵니다. 정보가 다 확인되기 전에는 꺼 두세요.
- 가격을 비워 두면 "스토어에서 확인"으로 표시됩니다. 확인되지 않은 가격·후기·수상 내역은 넣지 않습니다.
- 도메인이 정해지면 CMS `브랜드 기본 정보 → 사이트 주소(도메인)` 한 칸만 고치면 모든 canonical·사이트맵 주소가 바뀝니다.

## 공개 전 교체할 임시 사진

`src/assets/uploads/temp/` 의 `lux-` 사진은 다시 촬영하기 전까지 쓰는 **임시 사진**이에요(출처: 관리자 photo 폴더).
일부 사진에는 다른 브랜드 제품이 보이므로, 공개 전에 직접 찍은 사진으로 모두 바꿔 주세요.
사진 설명 끝에 "(임시 사진)"이 붙어 있어 CMS에서 찾기 쉬워요.

- 홈: 큰 사진 2칸, 에디트 3칸, 브랜드 이야기 가로 사진
- 패키지 이미지(`uploads/package/`)는 디자인 시안이라 사이트에 "(디자인 시안)"으로 표시. 로고 ®는 지운 상태
- 상품 18종 사진 (`temp/products/`, CMS > 상품). 상품 이름도 사진을 보고 붙인 임시 이름이에요 (CMS > 페이지 문구: 홈)
- 존 아이콘 7개 (CMS > 존)

## 백업(되돌리기) 방법

큰 변경 전에는 항상 지금 상태를 저장(commit)해 두세요. 터미널에서 이 폴더로 이동한 뒤:

```bash
git add -A
git commit -m "백업: (무엇을 바꾸기 전인지 적기)"
git push
```

- 저장 기록 보기: `git log --oneline`
- 아직 저장하지 않은 수정을 버리고 마지막 저장 상태로: `git restore .`
- 특정 저장 시점의 내용으로 되돌리는 새 저장 만들기: `git revert <기록번호>`

Pages CMS에서 저장 버튼을 누를 때마다 GitHub에 자동으로 저장 기록이 남으므로, CMS 수정도 GitHub의 History에서 언제든 되돌릴 수 있습니다.

## 내 컴퓨터에서 미리보기 (선택)

Node.js 22 이상 설치 후:

```bash
npm install
npm start        # http://localhost:8080 에서 확인
```
