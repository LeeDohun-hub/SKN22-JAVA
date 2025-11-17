# Eclipse Lombok 설정 가이드

Eclipse에서 Lombok이 인식되지 않아 발생하는 오류를 해결하는 방법입니다.

## 방법 1: Lombok 플러그인 설치 (권장)

### 1단계: Lombok JAR 다운로드

1. 브라우저에서 다음 URL 접속:
   ```
   https://projectlombok.org/download
   ```

2. `lombok.jar` 파일 다운로드

### 2단계: Eclipse에 Lombok 설치

1. **Eclipse 종료**

2. **Lombok 설치 실행**
   - 다운로드한 `lombok.jar` 파일을 더블클릭
   - 또는 명령 프롬프트에서:
     ```bash
     java -jar lombok.jar
     ```

3. **Eclipse 경로 선택**
   - Lombok 설치 창이 열리면
   - "Specify location" 버튼 클릭
   - Eclipse 설치 경로 선택 (예: `C:\eclipse\eclipse.exe`)
   - "Install/Update" 버튼 클릭
   - "Quit Installer" 클릭

4. **Eclipse 재시작**

### 3단계: Annotation Processing 활성화

1. **프로젝트 Properties 열기**
   - 프로젝트 우클릭 → Properties

2. **Annotation Processing 설정**
   - Java Compiler → Annotation Processing
   - "Enable annotation processing" 체크
   - Apply and Close

3. **프로젝트 새로고침**
   - 프로젝트 우클릭 → Refresh (F5)
   - 또는 프로젝트 우클릭 → Gradle → Refresh Gradle Project

### 4단계: 확인

1. **Lombok 작동 확인**
   - `Brand.java` 파일 열기
   - `@Getter` 어노테이션 위에 마우스 호버
   - Lombok이 인식되면 툴팁이 표시됨

2. **오류 해결 확인**
   - Problems View에서 Lombok 관련 오류가 사라졌는지 확인

## 방법 2: Gradle Annotation Processor 설정 확인

`build.gradle` 파일에 이미 올바르게 설정되어 있습니다:

```gradle
configurations {
    compileOnly {
        extendsFrom annotationProcessor
    }
}

dependencies {
    compileOnly 'org.projectlombok:lombok'
    annotationProcessor 'org.projectlombok:lombok'
}
```

## 방법 3: Eclipse 설정 확인

1. **Java Build Path 확인**
   - 프로젝트 우클릭 → Properties
   - Java Build Path → Libraries
   - "Modulepath" 또는 "Classpath"에 Lombok이 있는지 확인

2. **Project Facets 확인**
   - 프로젝트 우클릭 → Properties
   - Project Facets
   - Java 버전이 17인지 확인

3. **Java Compiler 확인**
   - 프로젝트 우클릭 → Properties
   - Java Compiler
   - Compiler compliance level이 17인지 확인

## 문제 해결

### 여전히 오류가 발생하는 경우

1. **프로젝트 클린 빌드**
   - Project → Clean
   - 프로젝트 선택 → Clean

2. **Gradle 프로젝트 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

3. **Eclipse 재시작**

4. **Lombok 재설치**
   - `lombok.jar` 다시 실행
   - Eclipse 경로 확인 후 재설치

### Lombok이 설치되었는지 확인

1. Eclipse 설치 폴더 확인
   - `eclipse.ini` 파일 열기
   - `-javaagent:lombok.jar` 라인이 있는지 확인

2. Eclipse About 확인
   - Help → About Eclipse IDE
   - "Installation Details" 클릭
   - "Plug-ins" 탭에서 "lombok" 검색

## 대안: Lombok 없이 사용하기

Lombok 설치가 어려운 경우, 직접 getter/setter를 작성할 수도 있지만, Lombok을 사용하는 것이 훨씬 간편합니다.

