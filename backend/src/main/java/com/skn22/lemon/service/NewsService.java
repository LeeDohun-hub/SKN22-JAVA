package com.skn22.lemon.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class NewsService {
    
    @Value("${naver.api.client-id:}")
    private String clientId;
    
    @Value("${naver.api.client-secret:}")
    private String clientSecret;
    
    private final RestTemplate restTemplate;
    
    public List<Map<String, String>> getNaverNews(String query) {
        // Naver API 키가 없으면 빈 리스트 반환
        if (clientId == null || clientId.isEmpty() || clientSecret == null || clientSecret.isEmpty()) {
            return new ArrayList<>();
        }
        
        try {
            String url = UriComponentsBuilder.fromHttpUrl("https://openapi.naver.com/v1/search/news.json")
                    .queryParam("query", query)
                    .queryParam("display", 3)
                    .queryParam("sort", "date")
                    .toUriString();
            
            HttpHeaders headers = new HttpHeaders();
            headers.set("X-Naver-Client-Id", clientId);
            headers.set("X-Naver-Client-Secret", clientSecret);
            
            HttpEntity<String> entity = new HttpEntity<>(headers);
            @SuppressWarnings("unchecked")
            ResponseEntity<Map> response = restTemplate.exchange(
                url, HttpMethod.GET, entity, Map.class
            );
            
            @SuppressWarnings("unchecked")
            Map<String, Object> body = (Map<String, Object>) response.getBody();
            if (body != null && body.containsKey("items")) {
                @SuppressWarnings("unchecked")
                List<Map<String, Object>> items = (List<Map<String, Object>>) body.get("items");
                
                List<Map<String, String>> cleanNews = new ArrayList<>();
                for (Map<String, Object> item : items) {
                    Map<String, String> news = new HashMap<>();
                    news.put("title", cleanHtml((String) item.get("title")));
                    news.put("link", (String) item.get("link"));
                    news.put("description", cleanHtml((String) item.get("description")));
                    cleanNews.add(news);
                }
                return cleanNews;
            }
        } catch (Exception e) {
            e.printStackTrace();
            // 예외 발생 시 빈 리스트 반환 (500 에러 방지)
        }
        
        return new ArrayList<>();
    }
    
    private String cleanHtml(String text) {
        if (text == null) return "";
        return text.replaceAll("<[^>]+>|&quot;|&gt;|&lt;|&amp;", "");
    }
}

