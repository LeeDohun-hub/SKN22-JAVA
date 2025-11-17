# 컴파일 오류 해결 가이드

## "SpringApplication cannot be resolved" 오류

이 오류는 Eclipse가 Gradle 의존성을 인식하지 못할 때 발생합니다.

## 해결 방법

### 방법 1: Gradle 프로젝트 새로고침 (가장 빠른 해결책)

1. **프로젝트 우클릭**
   - 프로젝트 이름에서 우클릭

2. **Gradle → Refresh Gradle Project**
   - Gradle 메뉴에서 "Refresh Gradle Project" 선택
   - 의존성이 자동으로 다운로드됩니다

3. **대기**
   - 하단 Progress View에서 진행 상황 확인
   - 완료될 때까지 기다립니다 (처음에는 시간이 걸릴 수 있습니다)

4. **프로젝트 새로고침**
   - 프로젝트 우클릭 → Refresh (F5)

5. **애플리케이션 재실행**

### 방법 2: 프로젝트 클린 빌드

1. **프로젝트 클린**
   - Project → Clean
   - 프로젝트 선택 → Clean

2. **Gradle 프로젝트 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

3. **빌드**
   - 프로젝트 우클릭 → Gradle → Build

### 방법 3: Build Path 확인 및 수정

1. **프로젝트 속성 열기**
   - 프로젝트 우클릭 → Properties

2. **Java Build Path 확인**
   - Java Build Path → Libraries 탭
   - "Modulepath" 또는 "Classpath"에 Spring Boot 라이브러리가 있는지 확인

3. **없다면 Gradle 새로고침**
   - Gradle → Refresh Gradle Project

### 방법 4: Gradle 의존성 수동 다운로드

터미널에서 다음 명령어 실행:

```bash
cd backend
gradlew.bat build --refresh-dependencies
```

또는 PowerShell에서:

```powershell
cd backend
cmd /c gradlew.bat build --refresh-dependencies
```

### 방법 5: Eclipse 재시작

1. **Eclipse 완전 종료**
2. **Eclipse 재시작**
3. **프로젝트 새로고침**
   - 프로젝트 우클릭 → Refresh (F5)
4. **Gradle 프로젝트 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

### 방법 6: 프로젝트 재import

1. **프로젝트 삭제 (소스는 유지)**
   - 프로젝트 우클릭 → Delete
   - "Delete project contents on disk" 체크 해제
   - OK

2. **프로젝트 재import**
   - File → Import → Gradle → Existing Gradle Project
   - `backend` 폴더 선택
   - Finish

3. **의존성 다운로드 대기**

## 확인 방법

### 1. 의존성 확인

터미널에서:

```bash
cd backend
gradlew.bat dependencies
```

Spring Boot 관련 의존성이 나열되어야 합니다.

### 2. 빌드 확인

터미널에서:

```bash
cd backend
gradlew.bat build
```

빌드가 성공하면 의존성이 제대로 다운로드된 것입니다.

### 3. Eclipse에서 확인

1. **프로젝트 Properties**
   - 프로젝트 우클릭 → Properties
   - Java Build Path → Libraries
   - Spring Boot 관련 라이브러리가 보여야 합니다

2. **Package Explorer**
   - 프로젝트 → Referenced Libraries
   - Spring Boot 관련 JAR 파일이 보여야 합니다

## 예상 소요 시간

- Gradle 프로젝트 새로고침: 1-5분 (의존성 다운로드 시간 포함)
- 프로젝트 클린 빌드: 1-2분
- 프로젝트 재import: 2-5분

## 추가 팁

### Gradle Wrapper 사용 확인

`backend` 폴더에 `gradlew.bat` 파일이 있는지 확인하세요. 없으면 Gradle Wrapper를 생성해야 합니다.

### 인터넷 연결 확인

Gradle이 Maven Central에서 의존성을 다운로드하므로 인터넷 연결이 필요합니다.

### 방화벽/프록시 설정

회사 네트워크나 방화벽이 있다면 설정이 필요할 수 있습니다.

