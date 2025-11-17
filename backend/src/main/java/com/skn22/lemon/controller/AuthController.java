package com.skn22.lemon.controller;

import com.skn22.lemon.dto.AuthResponse;
import com.skn22.lemon.dto.LoginRequest;
import com.skn22.lemon.dto.SignupRequest;
import com.skn22.lemon.entity.User;
import com.skn22.lemon.service.UserService;
import com.skn22.lemon.util.JwtUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class AuthController {
    
    private final UserService userService;
    private final JwtUtil jwtUtil;
    
    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@Valid @RequestBody SignupRequest request) {
        try {
            User user = userService.registerUser(
                    request.getEmail(),
                    request.getUsername(),
                    request.getPassword(),
                    request.getPhone()
            );
            
            String token = jwtUtil.generateToken(user.getEmail());
            
            AuthResponse response = new AuthResponse();
            response.setToken(token);
            response.setEmail(user.getEmail());
            response.setUsername(user.getUsername());
            response.setMessage("회원가입이 완료되었습니다.");
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            AuthResponse response = new AuthResponse();
            response.setMessage(e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        Optional<User> userOpt = userService.findByEmail(request.getEmail());
        
        if (userOpt.isEmpty()) {
            AuthResponse response = new AuthResponse();
            response.setMessage("이메일 또는 비밀번호가 잘못되었습니다.");
            return ResponseEntity.badRequest().body(response);
        }
        
        User user = userOpt.get();
        
        if (!userService.validatePassword(request.getPassword(), user.getPassword())) {
            AuthResponse response = new AuthResponse();
            response.setMessage("이메일 또는 비밀번호가 잘못되었습니다.");
            return ResponseEntity.badRequest().body(response);
        }
        
        String token = jwtUtil.generateToken(user.getEmail());
        
        AuthResponse response = new AuthResponse();
        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setUsername(user.getUsername());
        response.setMessage("로그인 성공");
        
        return ResponseEntity.ok(response);
    }
}

