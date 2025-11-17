package com.skn22.lemon.controller;

import com.skn22.lemon.service.NewsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class NewsController {
    
    private final NewsService newsService;
    
    @GetMapping
    public ResponseEntity<List<Map<String, String>>> getNews(@RequestParam(value = "query", defaultValue = "자동차 리콜") String query) {
        try {
            System.out.println("뉴스 조회 요청 - 쿼리: " + query);
            List<Map<String, String>> news = newsService.getNaverNews(query);
            System.out.println("뉴스 조회 결과 - 쿼리: " + query + ", 뉴스 수: " + news.size());
            return ResponseEntity.ok(news);
        } catch (Exception e) {
            System.err.println("뉴스 조회 실패 - 쿼리: " + query + ", 에러: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.ok(new ArrayList<>());
        }
    }
}

