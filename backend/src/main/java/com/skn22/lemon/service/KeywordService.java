package com.skn22.lemon.service;

import com.skn22.lemon.entity.Keyword;
import com.skn22.lemon.repository.KeywordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class KeywordService {
    
    private final KeywordRepository keywordRepository;
    
    public List<String> getAllKeywordTexts() {
        return keywordRepository.findAllByOrderByKeywordTextAsc()
                .stream()
                .map(Keyword::getKeywordText)
                .collect(Collectors.toList());
    }
    
    public Map<String, String> getAllKeywordsWithDesc() {
        Map<String, String> keywordMap = new HashMap<>();
        keywordRepository.findAllByOrderByKeywordTextAsc()
                .forEach(k -> keywordMap.put(k.getKeywordText(), 
                        k.getKeywordDesc() != null ? k.getKeywordDesc() : ""));
        return keywordMap;
    }
}

