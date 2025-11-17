package com.skn22.lemon.service;

import com.skn22.lemon.entity.Brand;
import com.skn22.lemon.entity.Model;
import com.skn22.lemon.repository.BrandRepository;
import com.skn22.lemon.repository.ModelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ModelService {
    
    private final ModelRepository modelRepository;
    private final BrandRepository brandRepository;
    
    public List<String> getModelNamesByBrand(String brandName) {
        if (brandName == null || brandName.isEmpty()) {
            System.out.println("브랜드명이 null이거나 비어있습니다.");
            return Collections.emptyList();
        }
        
        try {
            System.out.println("데이터베이스에서 차종 조회 시작 - 브랜드명: " + brandName);
            
            // 먼저 Brand를 찾아서 brandId를 얻음
            Optional<Brand> brandOpt = brandRepository.findByBrandName(brandName);
            if (brandOpt.isEmpty()) {
                System.out.println("브랜드를 찾을 수 없습니다 - 브랜드명: " + brandName);
                return Collections.emptyList();
            }
            
            Brand brand = brandOpt.get();
            System.out.println("브랜드 찾음 - 브랜드명: " + brandName + ", 브랜드ID: " + brand.getBrandId());
            
            // brandId로 Model 조회
            List<Model> models = modelRepository.findByBrandBrandIdOrderByModelName(brand.getBrandId());
            
            System.out.println("데이터베이스 조회 결과 - 브랜드명: " + brandName + ", 조회된 Model 엔티티 수: " + models.size());
            
            List<String> modelNames = models.stream()
                    .map(Model::getModelName)
                    .collect(Collectors.toList());
            
            System.out.println("차종명 추출 완료 - 브랜드명: " + brandName + ", 차종명 수: " + modelNames.size());
            return modelNames;
        } catch (Exception e) {
            System.err.println("차종 조회 중 예외 발생 - 브랜드명: " + brandName + ", 에러 메시지: " + e.getMessage());
            e.printStackTrace();
            return Collections.emptyList();
        }
    }
}

