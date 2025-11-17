# Backend - Lemon Scanner

Spring Boot 기반 백엔드 프로젝트입니다. **Gradle**을 빌드 도구로 사용합니다.

## 실행 방법 (Eclipse)

### 방법 1: Gradle 프로젝트로 Import (권장)

1. **프로젝트 Import**
   - Eclipse 실행
   - File → Import → Gradle → Existing Gradle Project
   - `backend` 폴더 선택
   - Finish 클릭
   - Gradle이 자동으로 의존성을 다운로드합니다

2. **Gradle Wrapper 확인**
   - Gradle Wrapper가 이미 설정되어 있습니다
   - `gradlew.bat` 파일이 있으면 바로 사용 가능합니다
   - 처음 실행 시 Gradle이 자동으로 다운로드됩니다

### 방법 2: 일반 프로젝트로 Import

1. **프로젝트 Import**
   - Eclipse 실행
   - File → Import → General → Existing Projects into Workspace
   - `backend` 폴더 선택
   - Finish 클릭

2. **Gradle 플러그인 설치**
   - Help → Eclipse Marketplace
   - "Buildship Gradle Integration" 검색 및 설치

3. **Gradle 프로젝트로 변환**
   - 프로젝트 우클릭 → Configure → Add Gradle Nature

### 설정 파일 생성

1. **application-local.properties 파일 생성**
   - `src/main/resources/application-local.properties` 파일 생성
   - 다음 내용 입력:
   ```properties
   spring.datasource.username=skn22
   spring.datasource.password=your_password
   naver.api.client-id=your_naver_client_id
   naver.api.client-secret=your_naver_client_secret
   ```

### 애플리케이션 실행

1. **Eclipse에서 실행**
   - `src/main/java/com/skn22/lemon/LemonScannerApplication.java` 파일 열기
   - 우클릭 → Run As → Java Application
   - 또는 `main` 메서드에서 Ctrl+F11

2. **Gradle 명령어로 실행 (Windows)**
   ```bash
   cd backend
   gradlew.bat bootRun
   ```
   
   또는 PowerShell에서:
   ```powershell
   cd backend
   cmd /c gradlew.bat bootRun
   ```

3. **확인**
   - 브라우저에서 `http://localhost:8080/api/brands` 접속
   - JSON 응답이 보이면 정상 작동

## 프로젝트 구조

```
backend/
├── src/
│   └── main/
│       ├── java/com/skn22/lemon/
│       │   ├── controller/    # REST API Controllers
│       │   ├── service/        # Business Logic
│       │   ├── repository/     # Data Access Layer
│       │   ├── entity/         # JPA Entities
│       │   ├── dto/            # Data Transfer Objects
│       │   ├── config/         # Configuration
│       │   └── LemonScannerApplication.java
│       └── resources/
│           ├── application.properties
│           └── application-local.properties
├── build.gradle
├── settings.gradle
├── gradle.properties
└── gradle/
    └── wrapper/
        ├── gradle-wrapper.jar
        └── gradle-wrapper.properties
```

## Gradle 명령어 (Windows)

```bash
# 프로젝트 빌드
gradlew.bat build

# 애플리케이션 실행
gradlew.bat bootRun

# 테스트 실행
gradlew.bat test

# 의존성 확인
gradlew.bat dependencies

# 클린 빌드
gradlew.bat clean build

# Gradle 버전 확인
gradlew.bat --version
```

**참고**: PowerShell에서는 `cmd /c gradlew.bat [명령어]` 형식으로 실행하거나, `& .\gradlew.bat [명령어]` 형식을 사용할 수 있습니다.

## API 엔드포인트

- `GET /api/brands` - 모든 브랜드 목록
- `GET /api/models/by-brand?brandName={brandName}` - 브랜드별 차종 목록
- `GET /api/keywords` - 모든 키워드 목록
- `GET /api/keywords/with-desc` - 키워드와 설명
- `POST /api/recalls/search` - 리콜 검색
- `GET /api/recalls/summary` - 요약 통계
- `GET /api/news?query={query}` - 네이버 뉴스 검색

## 기술 스택

- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL
- Gradle
- Lombok
