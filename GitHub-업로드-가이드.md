# GitHub에 코드 업로드하기

이미 GitHub 저장소를 만들었다면, 다음 단계로 로컬 코드를 업로드하세요.

## 📋 단계별 가이드

### 1단계: Git 초기화

터미널을 열고 프로젝트 폴더로 이동:

```bash
cd "/Users/user/Desktop/무제 폴더 3/image-resizer"
```

Git 저장소 초기화:

```bash
git init
```

### 2단계: 파일 추가

모든 파일을 Git에 추가:

```bash
git add .
```

### 3단계: 첫 커밋

변경사항을 커밋:

```bash
git commit -m "Initial commit: Image Resizer web app"
```

### 4단계: GitHub 저장소 연결

이미 만든 GitHub 저장소와 연결:

```bash
git remote add origin https://github.com/jinseongjeon/Image-Edit-ResizeAndCrop.git
```

> ⚠️ 저장소 이름이 다르다면 위 URL을 실제 저장소 URL로 변경하세요!

### 5단계: 메인 브랜치 설정

```bash
git branch -M main
```

### 6단계: 코드 업로드

GitHub에 푸시:

```bash
git push -u origin main
```

> 🔐 처음 푸시할 때 GitHub 사용자명과 비밀번호(또는 Personal Access Token)를 입력하라는 메시지가 나올 수 있습니다.

---

## 🚀 한 번에 실행하기

위의 모든 명령어를 한 번에 실행하려면:

```bash
cd "/Users/user/Desktop/무제 폴더 3/image-resizer"
git init
git add .
git commit -m "Initial commit: Image Resizer web app"
git branch -M main
git remote add origin https://github.com/jinseongjeon/Image-Edit-ResizeAndCrop.git
git push -u origin main
```

---

## 🔐 인증 문제 해결

### Personal Access Token 사용 (권장)

GitHub에서 비밀번호 대신 Personal Access Token을 사용해야 합니다:

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" 클릭
3. 권한 선택: `repo` 체크
4. "Generate token" 클릭
5. 생성된 토큰을 복사 (한 번만 보여줍니다!)
6. 푸시할 때 비밀번호 대신 이 토큰을 입력

### 또는 SSH 사용

SSH 키를 설정하면 토큰 없이도 사용할 수 있습니다:

```bash
# SSH URL로 변경
git remote set-url origin git@github.com:jinseongjeon/Image-Edit-ResizeAndCrop.git
```

---

## ✅ 업로드 확인

업로드가 완료되면:

1. GitHub 저장소 페이지를 새로고침
2. 모든 파일이 보이는지 확인
3. README.md 파일이 제대로 표시되는지 확인

---

## 📝 이후 업데이트

코드를 수정한 후 다시 업로드하려면:

```bash
git add .
git commit -m "업데이트 내용 설명"
git push
```

---

## 💡 팁

- `.gitignore` 파일이 있어서 `node_modules` 같은 불필요한 파일은 자동으로 제외됩니다
- 큰 파일은 GitHub에 업로드되지 않도록 설정되어 있습니다
- 배포 설정 파일들(`vercel.json`, `netlify.toml` 등)도 함께 업로드됩니다

