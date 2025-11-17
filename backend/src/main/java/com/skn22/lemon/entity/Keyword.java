package com.skn22.lemon.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Table(name = "Keyword")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Keyword {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "keyword_id")
    private Integer keywordId;
    
    @Column(name = "keyword_text", nullable = false, unique = true, length = 100)
    private String keywordText;
    
    @Column(name = "keyword_desc", columnDefinition = "TEXT")
    private String keywordDesc;
    
    @ManyToMany(mappedBy = "keywords", fetch = FetchType.LAZY)
    private List<Recall> recalls;
}

