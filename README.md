# 🍋 레몬 스캐너 (Lemon Scanner)

**자동차 리콜 현황 분석 및 비교 대시보드**

## 프로젝트 구조

이 프로젝트는 Java Spring Boot (Backend) + React (Frontend)로 구성되어 있습니다.

```
SKN22-JAVA/
├── backend/                # Spring Boot Backend (Eclipse IDE)
│   ├── src/
│   │   └── main/
│   │       ├── java/com/skn22/lemon/
│   │       │   ├── controller/    # REST API Controllers
│   │       │   ├── service/        # Business Logic
│   │       │   ├── repository/     # Data Access Layer
│   │       │   ├── entity/         # JPA Entities
│   │       │   ├── dto/            # Data Transfer Objects
│   │       │   └── config/         # Configuration
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml             # Maven Configuration
├── frontend/               # React Frontend (Cursor IDE)
│   ├── src/
│   │   ├── components/    # React Components
│   │   ├── pages/         # Page Components
│   │   ├── services/      # API Services
│   │   └── App.jsx
│   └── package.json
├── sql/                    # Database Scripts
└── assets/                 # Static Assets
```

## 기술 스택

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **MySQL**
- **Gradle**

### Frontend
- **React 18**
- **Vite**
- **React Router**
- **Axios**
- **Recharts** (차트 라이브러리)

## 실행 방법

### 1. 데이터베이스 설정

1. MySQL 데이터베이스 생성:
```sql
CREATE DATABASE lemon_scanner_db;
GRANT ALL PRIVILEGES ON lemon_scanner_db.* TO 'skn22'@'%';
```

2. 테이블 생성:
```bash
mysql -u skn22 -p lemon_scanner_db < sql/create_tables.sql
```

   또는 MySQL Workbench에서 `sql/create_tables.sql` 파일을 실행

3. 데이터 로드 (기존 Python 스크립트 사용 가능):
```bash
python sql/load_data_from_excel.py
```

### 2. Backend 실행 (Eclipse)

1. Eclipse에서 프로젝트 Import:
   - File → Import → Gradle → Existing Gradle Project
   - `backend` 폴더 선택
   - 또는 File → Import → General → Existing Projects into Workspace
   - `backend` 폴더 선택

2. `backend/src/main/resources/application-local.properties` 파일 생성 및 설정:
```properties
spring.datasource.username=skn22
spring.datasource.password=your_password
naver.api.client-id=your_naver_client_id
naver.api.client-secret=your_naver_client_secret
```

3. `LemonScannerApplication.java`를 Run As → Java Application으로 실행

4. Backend는 `http://localhost:8080`에서 실행됩니다.

### 3. Frontend 실행

1. `frontend` 디렉토리로 이동:
```bash
cd frontend
```

2. 의존성 설치:
```bash
npm install
```

3. 개발 서버 실행:
```bash
npm run dev
```

4. Frontend는 `http://localhost:3000`에서 실행됩니다.

## API 엔드포인트

### 리콜 검색
- `POST /api/recalls/search` - 리콜 검색
- `GET /api/recalls/summary` - 요약 통계

### 브랜드/차종
- `GET /api/brands` - 모든 브랜드 목록
- `GET /api/models/by-brand?brandName={brandName}` - 브랜드별 차종 목록

### 키워드
- `GET /api/keywords` - 모든 키워드 목록
- `GET /api/keywords/with-desc` - 키워드와 설명

### 뉴스
- `GET /api/news?query={query}` - 네이버 뉴스 검색

## 주요 기능

- ✅ 메인 대시보드 (리콜 현황 요약, 최신 뉴스)
- ✅ 상세 검색 (브랜드/차종/연도/키워드별 검색)
- 🔄 분석 리포트 (구현 예정)
- 🔄 부품 사전 (구현 예정)
- 🔄 FAQ & 문의 (구현 예정)
- 🔄 회원가입/로그인 (기본 구현 완료)
- 🔄 마이페이지 (구현 예정)

## 라이선스

MIT License
