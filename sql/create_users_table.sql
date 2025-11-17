-- User 테이블 생성 스크립트
-- JWT 인증을 위한 사용자 테이블

CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY COMMENT '사용자ID (기본키)',
    email VARCHAR(100) NOT NULL UNIQUE COMMENT '이메일 (로그인 ID)',
    username VARCHAR(50) NOT NULL COMMENT '이름 (닉네임)',
    password VARCHAR(255) NOT NULL COMMENT '비밀번호 (BCrypt 암호화)',
    phone VARCHAR(20) COMMENT '전화번호 (선택)',
    created_at DATETIME NOT NULL COMMENT '가입일시',
    updated_at DATETIME COMMENT '수정일시',
    
    INDEX idx_email (email)
) ENGINE=InnoDB COMMENT='사용자 정보 테이블 (JWT 인증)';

