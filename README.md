# ATAC Lab 홈페이지 (시안 v2, 2026-11-06)

v2: 분자미생물학연구실(micro.knu.ac.kr) 구성을 참고해 메인 화면을 바꿈. 흰 바탕 + 빨강(#E60000) 포인트.

## 이미지 (assets/img)
AI로 만든 임시 이미지입니다. 실제 연구 사진이 생기면 같은 파일명으로 덮어쓰면 바로 바뀝니다.
| 파일 | 쓰는 곳 |
|-|-|
| research1_fumigation.jpg | 연구 01 카드·상세 (훈증) |
| research2_toxicology.jpg | 연구 02 (독성 기작) |
| research3_analysis.jpg | 연구 03 (기기분석) |
| research4_voc_ai.jpg | 연구 04 (VOC·AI 진단) |
| sidebar_lab.jpg | 왼쪽 메뉴 배경 |
| contact_lab.jpg | Contact 배너, Join us 상단 |

`index.html`을 더블클릭하면 브라우저에서 바로 볼 수 있습니다.

## 메뉴 구성
- 장비 사진은 가로:세로 4:3 비율로 준비합니다. `instrument1.jpg`가 기준 비율입니다.
- Home → Research → Instruments → People → Publications (Papers, Patents) → Board 순서입니다.
- `Instruments`는 별도 페이지(`instruments.html`)이며, 장비 사진 `instrument1.jpg`–`instrument6.JPG`에 대응하는 카드 6개를 표시합니다. 02–06의 정보 항목은 비워 둡니다.

## 파일 구성
| 파일 | 내용 |
|-|-|
| index.html | 메인 (제목, 연구 카드 4개, Notice/Picture, Publication·People 바로가기, Contact) |
| research.html | 연구 분야 4개 상세 + 관련 논문 |
| professor.html | 교수 프로필, 학력, 경력, 대표논문 |
| members.html | Join us (모집 안내, 배울 수 있는 것), 구성원 자리 |
| publications.html | 논문 50편, 연도/대표 필터 |
| assets/site.js | 연락처, 메뉴, **연구 분야 내용**, **메인 Notice 목록(NEWS)** (여기만 고치면 전 페이지 반영) |
| assets/papers.js | 논문 목록 (`star:true` = 대표논문) |
| assets/style.css | 디자인 (대표색 `--red:#E60000`) |

## 자주 하는 수정
- 새 논문: `assets/papers.js` 맨 위에 한 줄 복사해서 추가
- 대표논문 바꾸기: 해당 줄에 `star:true` 넣거나 빼기
- 학교 로고: `assets/img/knu_logo.png` (투명 배경) → 모든 페이지 하단 오른쪽에 표시
- 교수 사진: `assets/img/professor.jpg` 이름으로 넣으면 자동 반영 (없으면 KK 글자 표시)
- 연구 분야 문구: `assets/site.js`의 `TOPICS`

## GitHub Pages로 올리기
1. GitHub 가입 후 새 저장소(repository) 생성 (예: `atac-lab`, Public)
2. 저장소 화면에서 **Add file → Upload files**로 이 `site` 폴더 안의 파일과 `assets` 폴더를 통째로 끌어다 놓고 Commit
3. **Settings → Pages → Source: Deploy from a branch → main / (root)** 저장
4. 1~2분 뒤 `https://<아이디>.github.io/atac-lab/` 주소로 열림
5. knu.ac.kr 하위 도메인을 받으면 Settings → Pages → Custom domain에 입력 (학교 전산 담당에 CNAME 연결 요청 필요)

## 아직 비어 있는 것
- 교수 사진, 대표 이미지(현재는 크로마토그램 그래픽으로 대체)
- 구성원, 연구과제, 장비, 소식 페이지 (내용이 생기면 추가)

## Board (Notice · Photos · Join us)
- 공지: `assets/site.js`의 `NOTICES` 맨 위에 추가. `album:"a1"`을 넣으면 사진첩과 연결되어 공지에 사진이 함께 나옵니다.
- 사진첩: 사진은 `assets/img/board/`에 넣고 `ALBUMS`에 추가. `notice:"n5"`로 공지와 연결합니다.
- 메인 화면 Notice/Picture 탭은 위 목록에서 자동으로 최신 항목을 가져옵니다.
