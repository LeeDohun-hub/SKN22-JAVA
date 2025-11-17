# 마이그레이션 가이드

## Python/Streamlit → Java Spring Boot + React 마이그레이션 완료

이 프로젝트는 Python/Streamlit 기반에서 Java Spring Boot (Backend) + React (Frontend)로 성공적으로 마이그레이션되었습니다.

## 주요 변경사항

### Backend (Java Spring Boot)

1. **프레임워크**: Streamlit → Spring Boot 3.2.0
2. **언어**: Python → Java 17
3. **아키텍처**: 
   - Entity (JPA)
   - Repository (Spring Data JPA)
   - Service (비즈니스 로직)
   - Controller (REST API)
   - DTO (데이터 전송 객체)

4. **데이터베이스**: MySQL (동일하게 유지)
5. **API**: RESTful API 엔드포인트 제공

### Frontend (React)

1. **프레임워크**: Streamlit → React 18
2. **빌드 도구**: Vite
3. **라우팅**: React Router
4. **HTTP 클라이언트**: Axios

## 제거된 파일

다음 Python/Streamlit 관련 파일들이 제거되었습니다:

- `Home.py`
- `requirements.txt`
- `backend/*.py` (모든 Python 백엔드 파일)
- `pages/*.py` (모든 Streamlit 페이지 파일)
- `sql/load_data_from_excel.py`

## 유지된 파일

다음 파일들은 데이터베이스 및 데이터 관련이므로 유지되었습니다:

- `sql/create_db.sql`
- `sql/create_tables.sql`
- `sql/*.xlsx` (데이터 파일)
- `data/` (데이터 파일)
- `assets/` (정적 자산)

## 실행 방법

### Backend (Eclipse)

1. Eclipse에서 프로젝트 Import
   - File → Import → Existing Maven Projects
   - `backend` 폴더 선택
2. Maven 프로젝트로 인식
3. `backend/src/main/resources/application-local.properties` 설정
4. `LemonScannerApplication.java` 실행

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API 엔드포인트

기존 Streamlit의 기능들이 REST API로 변환되었습니다:

- `/api/recalls/search` - 리콜 검색
- `/api/recalls/summary` - 요약 통계
- `/api/brands` - 브랜드 목록
- `/api/models/by-brand` - 차종 목록
- `/api/keywords` - 키워드 목록
- `/api/news` - 뉴스 검색

## 다음 단계

아직 구현되지 않은 기능들:
- 분석 리포트 페이지
- 부품 사전 페이지
- FAQ 페이지
- 회원가입/마이페이지 기능 완성

이 기능들은 기존 Python 코드를 참고하여 React 컴포넌트로 구현할 수 있습니다.

