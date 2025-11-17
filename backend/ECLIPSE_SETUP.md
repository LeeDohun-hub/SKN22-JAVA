# Eclipse 설정 가이드

## Eclipse에서 Gradle 프로젝트 실행하기

### 1단계: Buildship Gradle Integration 플러그인 설치

1. **Eclipse Marketplace 열기**
   - Help → Eclipse Marketplace

2. **Buildship 검색 및 설치**
   - 검색창에 "Buildship" 입력
   - "Buildship Gradle Integration" 선택
   - Install 클릭
   - 설치 완료 후 Eclipse 재시작

### 2단계: 프로젝트 Import

1. **Gradle 프로젝트로 Import**
   - File → Import
   - Gradle → Existing Gradle Project
   - Next 클릭

2. **프로젝트 경로 선택**
   - Project root directory: `C:\Workspaces\SKN22-JAVA\backend` 선택
   - (또는 Browse 버튼으로 backend 폴더 선택)
   - Finish 클릭

3. **의존성 다운로드 대기**
   - Gradle이 자동으로 의존성을 다운로드합니다
   - 하단 Progress View에서 진행 상황 확인
   - 완료될 때까지 기다립니다 (처음에는 시간이 걸릴 수 있습니다)

### 3단계: 프로젝트 빌드

1. **Gradle 프로젝트 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project
   - 또는 프로젝트 우클릭 → Refresh (F5)

2. **빌드 확인**
   - 프로젝트 우클릭 → Gradle → Build
   - 또는 터미널에서: `cd backend` → `gradlew.bat build`

### 4단계: 애플리케이션 실행

#### 방법 1: Java Application으로 실행 (권장)

1. **메인 클래스 열기**
   - `src/main/java/com/skn22/lemon/LemonScannerApplication.java` 파일 열기

2. **실행**
   - `main` 메서드에서 우클릭 → Run As → Java Application
   - 또는 파일 선택 후 Ctrl+F11

#### 방법 2: Run Configuration 생성

1. **Run Configuration 생성**
   - Run → Run Configurations
   - Java Application → 우클릭 → New Configuration

2. **설정**
   - Name: `LemonScannerApplication`
   - Project: `lemon-scanner` (프로젝트 이름)
   - Main class: `com.skn22.lemon.LemonScannerApplication` (Browse로 선택 가능)
   - Apply → Run

#### 방법 3: Gradle Task로 실행

1. **Gradle Task 실행**
   - 프로젝트 우클릭 → Run As → Run Configurations
   - Gradle Task → New Configuration
   - Tasks: `bootRun` 입력
   - Apply → Run

### 5단계: 확인

1. **서버 실행 확인**
   - 콘솔에 "Started LemonScannerApplication" 메시지 확인
   - 포트 8080에서 실행 중인지 확인

2. **API 테스트**
   - 브라우저에서 `http://localhost:8080/api/brands` 접속
   - JSON 응답이 보이면 정상 작동

## 문제 해결

### "The selection cannot be launched" 오류

**원인**: 프로젝트가 Gradle 프로젝트로 인식되지 않음

**해결 방법**:
1. 프로젝트 우클릭 → Configure → Add Gradle Nature
2. 프로젝트 우클릭 → Gradle → Refresh Gradle Project
3. Eclipse 재시작

### 의존성 다운로드 실패

**해결 방법**:
1. 인터넷 연결 확인
2. 방화벽/프록시 설정 확인
3. Gradle 캐시 삭제 후 재시도:
   ```bash
   cd backend
   gradlew.bat clean --refresh-dependencies
   ```

### Java 버전 오류

**확인 사항**:
- Java 17 이상이 설치되어 있는지 확인
- Eclipse에서 사용하는 Java 버전 확인:
  - Window → Preferences → Java → Installed JREs
  - Java 17 이상이 선택되어 있는지 확인

### Buildship 플러그인 설치 실패

**대안**:
1. 수동 설치:
   - Help → Install New Software
   - Work with: `https://download.eclipse.org/buildship/updates/e4.28/releases/3.1.7`
   - Buildship 선택 → Install

2. 또는 일반 Java 프로젝트로 Import:
   - File → Import → General → Existing Projects into Workspace
   - `backend` 폴더 선택
   - 프로젝트 우클릭 → Properties → Project Facets → Java 17 선택

## 유용한 팁

1. **Gradle Tasks 보기**
   - 프로젝트 우클릭 → Gradle → Show Gradle Tasks
   - 또는 Gradle Tasks View 열기

2. **의존성 새로고침**
   - `build.gradle` 파일 수정 후
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

3. **빌드 출력 확인**
   - Window → Show View → Gradle → Gradle Executions

4. **터미널에서 실행**
   ```bash
   cd C:\Workspaces\SKN22-JAVA\backend
   gradlew.bat bootRun
   ```

