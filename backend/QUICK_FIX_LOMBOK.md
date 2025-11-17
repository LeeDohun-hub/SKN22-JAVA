# Lombok 오류 빠른 해결 가이드

## 즉시 해결 방법

### 1단계: Lombok 설치 (약 2분 소요)

1. **Lombok JAR 실행**
   - 다운로드된 파일: `C:\Users\WORK\AppData\Local\Temp\lombok.jar`
   - 또는 https://projectlombok.org/download 에서 다운로드
   - `lombok.jar` 파일을 더블클릭하여 실행

2. **Eclipse 경로 선택**
   - Lombok 설치 창에서 "Specify location" 클릭
   - Eclipse 실행 파일 선택 (예: `C:\eclipse\eclipse.exe` 또는 설치된 경로)
   - "Install/Update" 버튼 클릭

3. **Eclipse 재시작**
   - Eclipse 완전히 종료 후 재시작

### 2단계: Eclipse 설정

1. **프로젝트 Properties 열기**
   - 프로젝트 우클릭 → Properties

2. **Annotation Processing 활성화**
   - Java Compiler → Annotation Processing
   - ✅ "Enable annotation processing" 체크
   - Apply and Close

3. **프로젝트 새로고침**
   - 프로젝트 우클릭 → Refresh (F5)
   - 또는 프로젝트 우클릭 → Gradle → Refresh Gradle Project

### 3단계: 확인

- Problems View에서 모든 Lombok 관련 오류가 사라져야 합니다
- `Brand.java` 같은 파일에서 `@Getter` 위에 마우스를 올리면 Lombok 툴팁이 표시됩니다

## 여전히 오류가 있는 경우

1. **프로젝트 클린**
   - Project → Clean
   - 프로젝트 선택 → Clean

2. **Gradle 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

3. **Eclipse 재시작**

4. **Java 버전 확인**
   - 프로젝트 우클릭 → Properties → Project Facets
   - Java 버전이 17인지 확인

## Lombok 설치 확인

Eclipse 설치 폴더의 `eclipse.ini` 파일을 열어서 다음 라인이 있는지 확인:
```
-javaagent:lombok.jar
```

또는:
- Help → About Eclipse IDE → Installation Details → Plug-ins
- "lombok" 검색하여 설치 여부 확인

