# MLB Player Vibe Coding

[MLB-Player-Performance-Analytics](https://github.com/WanKim00/MLB-Player-Performance-Analytics)를 **Cursor Vibe Coding**으로 개선·확장한 버전입니다.  
원본의 MLB Stats API + Firebase 즐겨찾기 구조는 유지하면서, UI/UX와 사용성을 전반적으로 업데이트했습니다.

**Live repo:** [github.com/WanKim00/MLB-Player-Vibe-Coding](https://github.com/WanKim00/MLB-Player-Vibe-Coding)

## 원본 대비 주요 변경

### Dashboard (Home)
- 라이트 테마 + bento 그리드 레이아웃
- 오늘 경기 스코어, 디비전 순위, 선수 검색, MLB 뉴스, 리더보드(홈런·승·타율)
- 순위/리더 데이터를 **오늘 날짜 기준**으로 조회

### UI / UX
- 네이비 sticky navbar + **MyPlayer** 로고
- 선수·팀 모달 레이아웃 및 가독성 개선
- Favorites 선수 카드 스타일 정리
- 실시간 선수 검색 (타이핑 시 목록 필터)

### Auth & Account
- **Google 로그인**만 지원 (Firebase Auth)
- **Account** 페이지 (프로필, 가입일, 즐겨찾기 수, 로그아웃)

## 스택

- React 19 + Vite 7
- React Router
- MLB Stats API (`src/services/mlbApi.js`)
- Firebase Auth / Firestore (즐겨찾기)

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 을 엽니다.

```bash
npm run build   # 프로덕션 빌드
npm run preview # 빌드 미리보기
```

## Firebase 설정

Firebase 프로젝트가 필요합니다. `src/services/firebase.js`에 웹 앱 설정이 들어 있습니다.

1. [Firebase Console](https://console.firebase.google.com)에서 프로젝트 생성
2. **Authentication → Sign-in method**에서 **Google** 활성화
3. **Firestore** 데이터베이스 생성
4. (선택) 본인 Firebase 설정으로 `firebase.js` 교체

## 페이지

| 경로 | 설명 |
|------|------|
| `/` | Dashboard |
| `/favorites` | 팔로우한 선수 (로그인 필요) |
| `/account` | 계정 설정 (로그인 필요) |

## GitHub에 올리기

```bash
git clone https://github.com/WanKim00/MLB-Player-Vibe-Coding.git
cd MLB-Player-Vibe-Coding
npm install
npm run dev
```

## 라이선스

원본 [MLB-Player-Performance-Analytics](https://github.com/WanKim00/MLB-Player-Performance-Analytics) 저장소의 라이선스를 따릅니다.
