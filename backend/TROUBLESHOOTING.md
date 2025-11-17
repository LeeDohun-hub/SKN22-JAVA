# 문제 해결 가이드

## MySQL "Public Key Retrieval is not allowed" 오류

### 해결 방법 1: application.properties 확인

`backend/src/main/resources/application.properties` 파일에 다음이 포함되어 있는지 확인:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/lemon_scanner_db?useSSL=false&serverTimezone=Asia/Seoul&characterEncoding=UTF-8&allowPublicKeyRetrieval=true
```

### 해결 방법 2: Eclipse 프로젝트 클린 빌드

1. **프로젝트 클린**
   - Project → Clean
   - 프로젝트 선택 → Clean

2. **프로젝트 새로고침**
   - 프로젝트 우클릭 → Refresh (F5)

3. **Gradle 프로젝트 새로고침**
   - 프로젝트 우클릭 → Gradle → Refresh Gradle Project

4. **애플리케이션 재시작**
   - 완전히 종료 후 다시 실행

### 해결 방법 3: MySQL 사용자 인증 방식 변경

MySQL에서 사용자의 인증 방식을 변경할 수 있습니다:

```sql
ALTER USER 'skn22'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

또는:

```sql
ALTER USER 'skn22'@'%' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

### 해결 방법 4: application-local.properties 확인

`backend/src/main/resources/application-local.properties` 파일이 있다면, 여기에도 URL을 추가하세요:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/lemon_scanner_db?useSSL=false&serverTimezone=Asia/Seoul&characterEncoding=UTF-8&allowPublicKeyRetrieval=true
spring.datasource.username=skn22
spring.datasource.password=your_password
```

### 해결 방법 5: Run Configuration 확인

Eclipse의 Run Configuration에서 Program arguments나 VM arguments에 다른 설정이 있는지 확인하세요.

### 해결 방법 6: 빌드 출력 디렉토리 확인

Eclipse의 빌드 출력 디렉토리(`bin/`)에 이전 설정 파일이 남아있을 수 있습니다. 프로젝트 클린을 실행하면 해결됩니다.

## 추가 확인 사항

1. **MySQL 서버 실행 확인**
   ```bash
   # Windows에서 MySQL 서비스 확인
   sc query MySQL80
   ```

2. **데이터베이스 존재 확인**
   ```sql
   SHOW DATABASES;
   USE lemon_scanner_db;
   SHOW TABLES;
   ```

3. **사용자 권한 확인**
   ```sql
   SHOW GRANTS FOR 'skn22'@'localhost';
   ```

4. **연결 테스트**
   ```bash
   mysql -u skn22 -p -h localhost lemon_scanner_db
   ```

