package com.skn22.lemon.repository;

import com.skn22.lemon.entity.Model;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ModelRepository extends JpaRepository<Model, Integer> {
    @Query("SELECT m FROM Model m JOIN FETCH m.brand b WHERE b.brandName = :brandName ORDER BY m.modelName")
    List<Model> findByBrandNameOrderByModelName(@Param("brandName") String brandName);
    
    List<Model> findByBrandBrandIdOrderByModelName(Integer brandId);
}

