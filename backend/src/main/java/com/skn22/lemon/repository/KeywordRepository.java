package com.skn22.lemon.repository;

import com.skn22.lemon.entity.Keyword;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KeywordRepository extends JpaRepository<Keyword, Integer> {
    List<Keyword> findAllByOrderByKeywordTextAsc();
    Optional<Keyword> findByKeywordText(String keywordText);
}

