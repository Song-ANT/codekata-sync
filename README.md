# CodeKata Sync (C# · Programmers)

프로그래머스 C# 코드카타를 **내 커리큘럼 길 관리 → 내장 웹뷰 문제 파싱 → 로컬 C# 테스트(커스텀 입출력) → VS Code 실시간 연동 → GitHub Public 포트폴리오 자동 푸쉬 & 클라우드 진도 동기화**까지 한 번에 수행하는 Windows 데스크톱 앱입니다.

---

## 📥 어디서든 간단히 다운로드 & 설치하기

### 방법 1. Windows 실행 파일 바로 다운로드 (가장 간단 · 추천)
별도 개발 환경 설정 없이 [GitHub Releases 페이지](https://github.com/Song-ANT/codekata-sync/releases/latest)에서 아래 파일 중 하나를 받아 바로 실행하세요.

- **무설치 포터블 버전**: `CodeKata-Sync-Portable-*.exe` (다운로드 후 바로 더블 클릭 실행)
- **설치 버전 (바탕화면 바로가기 자동 생성)**: `CodeKata-Sync-Setup-*.exe`

> 실행 후 작업표시줄의 앱 아이콘을 우클릭 → **작업 표시줄에 고정**해 두면 편하게 사용할 수 있습니다.

### 방법 2. 소스 코드로 바로 실행하기 (PowerShell)
Node.js가 설치된 PC라면 아래 명령어로 바로 실행할 수 있습니다.

```powershell
git clone https://github.com/Song-ANT/codekata-sync.git
cd codekata-sync
npm install
npm start
```

---

## ☁️ 어느 PC에서 풀든 내 커리큘럼 길 이어서 풀기

1. 앱 우측 상단 **[설정]**에서 본인의 **GitHub Personal Access Token(PAT)** 과 **Public 코드카타 저장소 이름**(예: `codekata-csharp`)을 입력합니다.
2. **[내 커리큘럼 길]** 탭에서 나만의 로드맵을 만들거나 문제를 풀면, GitHub 저장소의 `.codekata/progress.json`에 자동으로 동기화됩니다.
3. 다른 PC(집/회사 등)에서 앱을 설치하고 같은 GitHub 저장소만 연결하면:
   - 내가 구성한 **커리큘럼 길**
   - 지금까지 **통과/푸쉬한 문제 목록**
   - 작성해 둔 **문제 요약 & 회고 노트**
   가 자동으로 복원됩니다!

---

## ✨ 주요 기능

- **내 커리큘럼 길 (My Learning Path)**: 추천 C# 트랙이나 원하는 프로그래머스 문제를 내 길에 담아 순서를 관리하고, 다음 차례 문제를 바로 이어 풀기
- **C# 4단계 전체 커리큘럼 (32문제)**: Lv.0 기초 문법부터 Lv.3 실전 알고리즘까지 C# 지원 문제 엄선
- **프로그래머스 내장 웹뷰 연동**: 로그인 세션 유지, 문제·제한사항·입출력 예제 자동 파싱, 원클릭 C# 전환 및 코드 주입·채점 제출, 통과 자동 감지
- **C# 로컬 테스트 러너 & 커스텀 테스트케이스**: `.NET 8 SDK` 기반 자동 테스트 실행 및 Diff 비교 (`.NET SDK` 미설치 시 앱 상단 배너에서 원클릭 자동 설치 지원)
- **VS Code 원클릭 연동**: `[VS Code로 열기]` + 파일 감시(`chokidar`)로 VS Code에서 저장(`Ctrl+S`) 즉시 앱에 반영 및 자동 테스트 실행
- **저작권 안전 GitHub Public 푸쉬**: 문제 원문 복제 없이 **제목 · 난이도 · 유형 · 원본 링크 · 핵심 요약 · 내 회고(`README.md`) + `Solution.cs`**만 Public 저장소에 깔끔하게 커밋
