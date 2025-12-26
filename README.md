# Image Resizer - Aspect Ratio Tool

A Mac OS-friendly web app that automatically resizes and crops images based on predefined aspect ratios. All processing happens locally in your browser - no server required.

## Features

- **Multiple Model Presets**: Support for Gemini-3.0-Pro-Image, Gemini-2.5-Flash-Image, Seedream-4.5, and Flux Kontext
- **Automatic Ratio Matching**: Finds the closest matching aspect ratio for each image
- **Smart Cropping**: Implements CSS `object-fit: cover` behavior (centered, no distortion)
- **Batch Processing**: Process 1-100 images at once
- **Drag & Drop**: Easy file selection with drag-and-drop support
- **ZIP Download**: Download all processed images in a single ZIP file
- **Client-Side Only**: Everything runs locally in your browser

## Supported Models

### Gemini-3.0-Pro-Image
10 predefined aspect ratios with exact resolutions

### Gemini-2.5-Flash-Image
10 predefined aspect ratios optimized for Flash model

### Seedream-4.5
8 high-resolution aspect ratios

### Flux Kontext
17 fixed resolution buckets for optimal Kontext model performance

## Quick Start (즉시 실행)

### 방법 1: 간단한 실행 스크립트 (추천)

터미널에서 다음 명령어를 실행하세요:

```bash
./빌드-및-실행.sh
```

또는

```bash
./run.sh
```

이 스크립트는 자동으로:
- Node.js 설치 여부 확인
- 필요한 패키지 설치
- 개발 서버 시작
- 브라우저 자동 열기

### 방법 2: 수동 실행

```bash
# 1. 의존성 설치 (처음 한 번만)
npm install

# 2. 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어주세요.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Production Build (프로덕션 빌드)

빌드 후 정적 파일로 서빙하려면:

```bash
./run-build.sh
```

또는

```bash
npm run build
npm run preview
```

## Deployment (배포)

웹에서 다른 사람들도 사용할 수 있게 배포하는 방법:

### 빠른 배포 (Vercel 추천)

1. GitHub에 코드 업로드 (`./GitHub-업로드.sh` 실행)
2. https://vercel.com 방문
3. GitHub 저장소 연결
4. 자동 배포 완료!

자세한 내용은 `배포-가이드.md` 또는 `빠른-배포-가이드.txt` 참고

### 배포 옵션

- **Vercel** (가장 쉬움) - `vercel.json` 포함
- **Netlify** - `netlify.toml` 포함
- **GitHub Pages** - `.github/workflows/deploy.yml` 포함
- **직접 호스팅** - `npm run build` 후 `dist` 폴더 업로드

### 배포 전 테스트

```bash
./배포-테스트.sh
```

또는

```bash
npm run build
npm run preview
```

## How It Works

1. **Ratio Matching**: For each image, the app calculates its aspect ratio and finds the closest match from the selected model's predefined table using absolute difference.

2. **Resize & Crop**: The image is scaled to cover both target dimensions (like CSS `object-fit: cover`), then cropped from the center to match the target resolution exactly.

3. **Batch Processing**: Images are processed asynchronously to prevent UI freezing, with progress updates.

4. **Output**: Processed images are named using the pattern: `originalFilename__{ratio}_{width}x{height}.jpg`

## Browser Compatibility

- Safari (Mac OS)
- Chrome (Mac OS)
- Other modern browsers with Canvas API support

## License

MIT
