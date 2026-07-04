# 실시간 단어 찾기 게임

Firebase Realtime Database, GitHub, Vercel 학습용 실시간 인터랙티브 웹앱입니다.

## 파일 구성

```text
word-finder-realtime-game
├─ index.html
├─ student.html
├─ admin.html
├─ style.css
├─ firebase-config.js
├─ student.js
├─ admin.js
├─ firebase-rules.json
├─ firebase-data.json
└─ README.md
```

## 화면 구분

| 파일 | 역할 |
|---|---|
| index.html | 첫 화면, 학생/강사 입장 선택 |
| student.html | 학생 화면 |
| admin.html | 강사 화면 |

## 실행 방법

1. 압축을 풉니다.
2. `index.html`을 엽니다.
3. 학생은 `학생 입장`을 누릅니다.
4. 강사는 `강사 입장`을 누릅니다.
5. 강사 비밀번호 `admin`을 입력합니다.
6. 강사 화면에서 주제와 단어 변경 시간을 고릅니다.
7. `게임 시작`을 누릅니다.

## 게임 규칙

- 강사가 선택한 주제 단어 클릭: +1점
- 다른 주제 단어 클릭: -1점
- 단어는 3초, 5초, 10초 간격으로 바뀝니다.
- 게임 시간은 60초입니다.
- 게임 종료 후 모든 화면에 TOP 3 순위가 표시됩니다.

## Firebase 설정

`firebase-config.js`에 사용자가 제공한 Firebase 설정값이 적용되어 있습니다.

## Firebase Rules

학습용으로는 Firebase Realtime Database Rules에 아래 규칙을 넣을 수 있습니다.

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

주의: 이 규칙은 학습용 공개 규칙입니다. 실제 배포용 보안 규칙은 아닙니다.

## Vercel 배포

1. GitHub에 이 폴더의 파일을 업로드합니다.
2. Vercel에서 New Project를 누릅니다.
3. GitHub 저장소를 연결합니다.
4. Framework Preset은 Other 또는 Static으로 둡니다.
5. 배포합니다.

## 주의

현재 강사 비밀번호 `admin`은 학습용으로 `admin.js`에 들어 있습니다.
실제 공개 서비스에서는 비밀번호를 프론트엔드 코드에 넣으면 노출됩니다.
Next.js API Route와 환경변수를 사용하는 방식으로 바꾸는 것이 안전합니다.
