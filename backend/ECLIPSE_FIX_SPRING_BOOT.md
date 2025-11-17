# Eclipse에서 SpringApplication 오류 해결하기

## 문제
```
Exception in thread "main" java.lang.Error: Unresolved compilation problem: 
	SpringApplication cannot be resolved
```

## 원인
Eclipse가 Gradle 의존성을 제대로 로드하지 못했습니다.

## 해결 방법 (순서대로 시도)

### 방법 1: Gradle 프로젝트 새로고침 (가장 중요!)

1. **Eclipse에서 프로젝트 선택**
   - Package Explorer에서 `lemon-scanner` 프로젝트 선택

2. **Gradle 새로고침**
   - 프로젝트 우클릭
   - **Gradle** → **Refresh Gradle Project** 클릭
   - ⚠️ 이 작업은 필수입니다!

3. **진행 상황 확인**
   - 하단 Progress View에서 진행 상황 확인
   - "Downloading dependencies..." 메시지 확인
   - 완료될 때까지 기다리세요 (1-5분 소요)

4. **프로젝트 새로고침**
   - 프로젝트 우클릭 → **Refresh** (F5)

5. **오류 확인**
   - Problems View에서 오류가 사라졌는지 확인
   - `LemonScannerApplication.java` 파일에서 빨간 줄이 사라졌는지 확인

### 방법 2: 프로젝트 클린 빌드

1. **프로젝트 클린**
   - **Project** → **Clean...**
   - `lemon-scanner` 프로젝트 선택
   - **Clean** 클릭

2. **Gradle 새로고침**
   - 프로젝트 우클릭 → **Gradle** → **Refresh Gradle Project**

3. **빌드**
   - 프로젝트 우클릭 → **Gradle** → **Build**

### 방법 3: Build Path 확인

1. **프로젝트 Properties 열기**
   - 프로젝트 우클릭 → **Properties**

2. **Java Build Path 확인**
   - **Java Build Path** → **Libraries** 탭
   - **"Gradle: org.springframework.boot:spring-boot-starter-web:3.2.0"** 같은 항목이 보여야 합니다
   - 없다면 **Gradle → Refresh Gradle Project** 다시 실행

3. **Modulepath 확인**
   - **Modulepath** 섹션에 Spring Boot 관련 라이브러리가 있는지 확인

### 방법 4: Eclipse 재시작

1. **Eclipse 완전 종료**
2. **Eclipse 재시작**
3. **프로젝트 새로고침**
   - 프로젝트 우클릭 → **Refresh** (F5)
4. **Gradle 새로고침**
   - 프로젝트 우클릭 → **Gradle** → **Refresh Gradle Project**

### 방법 5: 프로젝트 재import

1. **프로젝트 삭제 (소스는 유지)**
   - 프로젝트 우클릭 → **Delete**
   - ⚠️ **"Delete project contents on disk" 체크 해제** (중요!)
   - **OK** 클릭

2. **프로젝트 재import**
   - **File** → **Import**
   - **Gradle** → **Existing Gradle Project**
   - **Next** 클릭
   - **Project root directory**: `C:\Workspaces\SKN22-JAVA\backend` 선택
   - **Finish** 클릭

3. **의존성 다운로드 대기**
   - 하단 Progress View에서 진행 상황 확인
   - 완료될 때까지 기다리세요

## 확인 방법

### 1. Package Explorer에서 확인

1. **프로젝트 확장**
   - `lemon-scanner` 프로젝트 확장
   - **Referenced Libraries** 폴더 확인
   - Spring Boot 관련 JAR 파일들이 보여야 합니다:
     - `spring-boot-3.2.0.jar`
     - `spring-boot-autoconfigure-3.2.0.jar`
     - `spring-core-6.1.1.jar`
     - 등등...

### 2. Problems View 확인

1. **Problems View 열기**
   - **Window** → **Show View** → **Problems**
   - 또는 하단 Problems 탭 클릭

2. **오류 확인**
   - "SpringApplication cannot be resolved" 오류가 사라졌는지 확인

### 3. 코드에서 확인

1. **LemonScannerApplication.java 파일 열기**
2. **import 문 확인**
   - `import org.springframework.boot.SpringApplication;`에 빨간 줄이 없어야 합니다
3. **SpringApplication.run() 확인**
   - `SpringApplication.run()`에 빨간 줄이 없어야 합니다

## 추가 팁

### Buildship 플러그인 확인

1. **Help** → **About Eclipse IDE** → **Installation Details**
2. **Installed Software** 탭
3. "Buildship" 검색
4. **Buildship Gradle Integration**이 설치되어 있어야 합니다

### Java 버전 확인

1. **Window** → **Preferences** → **Java** → **Installed JREs**
2. Java 17 이상이 선택되어 있어야 합니다

### Gradle 설정 확인

1. **Window** → **Preferences** → **Gradle**
2. **Gradle distribution**: "Gradle wrapper" 선택 확인

## 예상 소요 시간

- Gradle 프로젝트 새로고침: 1-5분 (의존성 다운로드 시간 포함)
- 프로젝트 클린 빌드: 1-2분
- 프로젝트 재import: 2-5분

## 가장 중요한 것

**"Gradle → Refresh Gradle Project"**를 반드시 실행하세요!
이것이 가장 빠르고 확실한 해결 방법입니다.

