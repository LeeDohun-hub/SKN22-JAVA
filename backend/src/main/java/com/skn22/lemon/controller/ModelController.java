package com.skn22.lemon.controller;

import com.skn22.lemon.service.ModelService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/models")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ModelController {
    
    private final ModelService modelService;
    
    @GetMapping("/by-brand")
    public ResponseEntity<List<String>> getModelsByBrand(@RequestParam("brandName") String brandName) {
        try {
            System.out.println("차종 조회 요청 - 브랜드명: " + brandName);
            List<String> models = modelService.getModelNamesByBrand(brandName);
            System.out.println("차종 조회 결과 - 브랜드명: " + brandName + ", 차종 수: " + models.size());
            return ResponseEntity.ok(models);
        } catch (Exception e) {
            System.err.println("차종 조회 실패 - 브랜드명: " + brandName + ", 에러: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.ok(Collections.emptyList());
        }
    }
}

