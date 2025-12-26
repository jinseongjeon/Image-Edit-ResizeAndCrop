# GitHub 인증 가이드

코드를 GitHub에 업로드할 때 인증이 필요한 경우, **Personal Access Token**을 생성하세요.

## ❌ 하지 말아야 할 것

- GitHub App 등록 (필요 없음)
- OAuth App 등록 (필요 없음)
- 복잡한 설정 (필요 없음)

## ✅ 올바른 방법: Personal Access Token 생성

### 단계별 가이드

1. **GitHub에 로그인**
   - https://github.com 에 로그인

2. **Settings로 이동**
   - 우측 상단 프로필 아이콘 클릭
   - "Settings" 클릭

3. **Developer settings로 이동**
   - 왼쪽 메뉴 맨 아래 "Developer settings" 클릭
   - 또는 직접: https://github.com/settings/apps

4. **Personal access tokens 선택**
   - 왼쪽 메뉴에서 "Personal access tokens" 클릭
   - "Tokens (classic)" 선택
   - 또는 직접: https://github.com/settings/tokens

5. **새 토큰 생성**
   - "Generate new token" 클릭
   - "Generate new token (classic)" 선택

6. **토큰 설정**
   - **Note**: "Image Resizer Upload" (원하는 이름)
   - **Expiration**: 원하는 기간 선택 (90 days, 1 year 등)
   - **Select scopes**: 
     - ✅ **repo** 체크 (모든 항목 자동 체크됨)
     - 이것만 체크하면 됩니다!

7. **토큰 생성**
   - 맨 아래 "Generate token" 클릭

8. **토큰 복사**
   - ⚠️ **중요**: 이 토큰은 한 번만 보여집니다!
   - 토큰을 복사해서 안전한 곳에 저장해두세요
   - 예: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

## 🔐 토큰 사용하기

### 방법 1: 푸시할 때 사용

```bash
git push -u origin main
```

- Username: GitHub 사용자명 입력
- Password: **비밀번호가 아니라** 방금 생성한 **Personal Access Token** 입력

### 방법 2: Git Credential Helper 사용 (추천)

토큰을 한 번 저장하면 다음부터 자동으로 사용됩니다:

```bash
# macOS Keychain에 저장
git config --global credential.helper osxkeychain

# 그 다음 푸시
git push -u origin main
```

이제 토큰을 입력하면 자동으로 저장되어 다음부터는 입력할 필요가 없습니다.

## 💡 왜 Personal Access Token인가?

- GitHub는 2021년 8월부터 비밀번호로 Git 작업을 할 수 없게 했습니다
- 보안을 위해 Personal Access Token을 사용해야 합니다
- 토큰은 비밀번호처럼 사용하되, 더 안전합니다

## 🔒 보안 팁

1. **토큰을 공유하지 마세요**
   - 비밀번호처럼 다루세요

2. **필요한 권한만 부여**
   - `repo` 권한만 체크하면 충분합니다

3. **토큰 만료 기간 설정**
   - 장기간 사용하지 않으면 만료되도록 설정

4. **토큰이 유출되면 즉시 삭제**
   - Settings → Developer settings → Personal access tokens
   - 해당 토큰 옆의 삭제 버튼 클릭

## ❓ 자주 묻는 질문

**Q: GitHub App을 등록해야 하나요?**  
A: 아니요. Personal Access Token만 있으면 됩니다.

**Q: OAuth App을 만들어야 하나요?**  
A: 아니요. 필요 없습니다.

**Q: 토큰을 잃어버렸어요**  
A: 새로 생성하세요. 기존 토큰은 다시 볼 수 없습니다.

**Q: 토큰이 만료되었어요**  
A: 새로 생성하거나 만료 기간을 연장하세요.

## 📝 요약

1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. `repo` 권한 체크
4. 토큰 생성 및 복사
5. `git push` 할 때 비밀번호 대신 토큰 입력

끝! 간단합니다. 🎉

