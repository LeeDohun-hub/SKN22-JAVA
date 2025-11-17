package com.skn22.lemon.service;

import com.skn22.lemon.entity.Brand;
import com.skn22.lemon.repository.BrandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BrandService {
    
    private final BrandRepository brandRepository;
    
    public List<String> getAllBrandNames() {
        return brandRepository.findAllByOrderByBrandNameAsc()
                .stream()
                .map(Brand::getBrandName)
                .collect(Collectors.toList());
    }
}

