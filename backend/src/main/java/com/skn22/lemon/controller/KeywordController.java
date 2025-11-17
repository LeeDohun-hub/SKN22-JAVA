package com.skn22.lemon.controller;

import com.skn22.lemon.service.KeywordService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/keywords")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class KeywordController {
    
    private final KeywordService keywordService;
    
    @GetMapping
    public ResponseEntity<List<String>> getAllKeywords() {
        return ResponseEntity.ok(keywordService.getAllKeywordTexts());
    }
    
    @GetMapping("/with-desc")
    public ResponseEntity<Map<String, String>> getAllKeywordsWithDesc() {
        return ResponseEntity.ok(keywordService.getAllKeywordsWithDesc());
    }
}

