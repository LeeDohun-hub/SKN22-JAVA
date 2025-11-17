package com.skn22.lemon.service;

import com.skn22.lemon.entity.Recall;
import com.skn22.lemon.repository.BrandRepository;
import com.skn22.lemon.repository.ModelRepository;
import com.skn22.lemon.repository.RecallRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RecallService {
    
    private final RecallRepository recallRepository;
    private final BrandRepository brandRepository;
    private final ModelRepository modelRepository;
    
    public List<Recall> searchRecalls(String brandName, String modelName, Integer year, String keyword) {
        // "전체" 선택 시 null로 변환
        if ("전체".equals(brandName)) brandName = null;
        if ("전체".equals(modelName)) modelName = null;
        if ("전체".equals(keyword)) keyword = null;
        
        return recallRepository.searchRecalls(brandName, modelName, year, keyword);
    }
    
    public Map<String, Object> getSummaryStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // 1. 총 리콜 건수
        Long totalRecalls = recallRepository.countAllRecalls();
        stats.put("total_recalls", totalRecalls != null ? totalRecalls : 0);
        
        // 2. 총 브랜드 수
        Long totalBrands = brandRepository.count();
        stats.put("total_brands", totalBrands != null ? totalBrands : 0);
        
        // 3. 총 차종 수
        Long totalModels = modelRepository.count();
        stats.put("total_models", totalModels != null ? totalModels : 0);
        
        // 4. 최다 리콜 브랜드
        Object[] mostRecallBrand = recallRepository.findMostRecallBrand();
        if (mostRecallBrand != null && mostRecallBrand.length == 2) {
            stats.put("most_recall_brand", new Object[]{
                mostRecallBrand[0] != null ? mostRecallBrand[0] : "N/A",
                mostRecallBrand[1] != null ? mostRecallBrand[1] : 0
            });
        } else {
            stats.put("most_recall_brand", new Object[]{"N/A", 0});
        }
        
        // 5. 데이터 기준 기간
        Object[] dateRange = recallRepository.getDateRange();
        if (dateRange != null && dateRange.length == 2) {
            stats.put("data_period", Map.of(
                "min_date", dateRange[0] != null ? dateRange[0].toString() : "N/A",
                "max_date", dateRange[1] != null ? dateRange[1].toString() : "N/A"
            ));
        } else {
            stats.put("data_period", Map.of("min_date", "N/A", "max_date", "N/A"));
        }
        
        return stats;
    }
}

