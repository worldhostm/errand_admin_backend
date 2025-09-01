# Errand Admin Backend

심부름 관리 시스템의 백엔드 API 서버입니다.

## 기능

- 📊 대시보드 통계 정보 제공
- 👥 사용자 관리 (의뢰자/도우미)
- 📋 심부름 관리 (생성, 수정, 삭제, 상태 변경)
- 🔍 필터링 및 페이지네이션 지원

## 기술 스택

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **CORS**: 프론트엔드와의 통신 지원

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 프로덕션 실행
npm start
```

## API 엔드포인트

### 대시보드
- `GET /api/dashboard/stats` - 대시보드 통계
- `GET /api/dashboard/recent-errands` - 최근 심부름 목록

### 사용자 관리
- `GET /api/users` - 사용자 목록 조회
- `GET /api/users/:id` - 특정 사용자 조회
- `POST /api/users` - 사용자 생성
- `PUT /api/users/:id` - 사용자 수정
- `DELETE /api/users/:id` - 사용자 삭제

### 심부름 관리
- `GET /api/errands` - 심부름 목록 조회
- `GET /api/errands/:id` - 특정 심부름 조회
- `POST /api/errands` - 심부름 생성
- `PUT /api/errands/:id` - 심부름 수정
- `DELETE /api/errands/:id` - 심부름 삭제

## 환경 설정

`.env` 파일에서 다음 변수들을 설정할 수 있습니다:

```env
PORT=8000
NODE_ENV=development
```

## 프론트엔드 연동

프론트엔드는 `http://localhost:3000`에서 실행되는 것으로 가정하며, CORS가 설정되어 있습니다.

## 데이터

현재는 메모리 내 목 데이터를 사용합니다. 실제 프로덕션 환경에서는 데이터베이스(MongoDB, PostgreSQL 등)로 교체하세요.