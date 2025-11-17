package com.skn22.lemon.repository;

import com.skn22.lemon.entity.Recall;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecallRepository extends JpaRepository<Recall, Integer> {
    
    @Query("SELECT r FROM Recall r " +
           "JOIN r.model m " +
           "JOIN m.brand b " +
           "LEFT JOIN r.keywords k " +
           "WHERE (:brandName IS NULL OR b.brandName = :brandName) " +
           "AND (:modelName IS NULL OR m.modelName = :modelName) " +
           "AND (:year IS NULL OR YEAR(r.recallDate) = :year) " +
           "AND (:keyword IS NULL OR k.keywordText = :keyword) " +
           "GROUP BY r.recallId " +
           "ORDER BY r.recallDate DESC")
    List<Recall> searchRecalls(
        @Param("brandName") String brandName,
        @Param("modelName") String modelName,
        @Param("year") Integer year,
        @Param("keyword") String keyword
    );
    
    @Query("SELECT COUNT(r) FROM Recall r")
    Long countAllRecalls();
    
    @Query("SELECT MIN(r.recallDate), MAX(r.recallDate) FROM Recall r WHERE r.recallDate IS NOT NULL")
    Object[] getDateRange();
    
    @Query("SELECT b.brandName, COUNT(r.recallId) as count " +
           "FROM Recall r JOIN r.model m JOIN m.brand b " +
           "GROUP BY b.brandName ORDER BY count DESC LIMIT 1")
    Object[] findMostRecallBrand();
}

