package com.skn22.lemon.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "Recall")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Recall {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "recall_id")
    private Integer recallId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "model_id", nullable = false)
    private Model model;
    
    @Column(name = "reason", columnDefinition = "TEXT")
    private String reason;
    
    @Column(name = "prod_from")
    private LocalDate prodFrom;
    
    @Column(name = "prod_to")
    private LocalDate prodTo;
    
    @Column(name = "recall_date")
    private LocalDate recallDate;
    
    @Column(name = "recall_count")
    private Integer recallCount;
    
    @Column(name = "correction_count")
    private Integer correctionCount;
    
    @Column(name = "correction_rate")
    private Float correctionRate;
    
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "Recall_Keyword_Junction",
        joinColumns = @JoinColumn(name = "recall_id"),
        inverseJoinColumns = @JoinColumn(name = "keyword_id")
    )
    private List<Keyword> keywords;
}

