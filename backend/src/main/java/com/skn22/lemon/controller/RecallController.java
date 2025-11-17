package com.skn22.lemon.controller;

import com.skn22.lemon.dto.RecallResponse;
import com.skn22.lemon.dto.RecallSearchRequest;
import com.skn22.lemon.entity.Recall;
import com.skn22.lemon.service.RecallService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/recalls")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class RecallController {
    
    private final RecallService recallService;
    
    @PostMapping("/search")
    public ResponseEntity<List<RecallResponse>> searchRecalls(@RequestBody RecallSearchRequest request) {
        List<Recall> recalls = recallService.searchRecalls(
            request.getBrand(),
            request.getModel(),
            request.getYear(),
            request.getKeyword()
        );
        
        List<RecallResponse> responses = recalls.stream()
                .limit(200) // 최대 200건
                .map(RecallResponse::fromEntity)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(responses);
    }
    
    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummaryStats() {
        return ResponseEntity.ok(recallService.getSummaryStats());
    }
}

