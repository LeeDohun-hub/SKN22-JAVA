package com.skn22.lemon.dto;

import com.skn22.lemon.entity.Recall;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecallResponse {
    private Integer recallId;
    private String brand;
    private String model;
    private LocalDate recallDate;
    private LocalDate prodFrom;
    private LocalDate prodTo;
    private String reason;
    private Integer recallCount;
    private Integer correctionCount;
    private Float correctionRate;
    private List<String> keywords;
    
    public static RecallResponse fromEntity(Recall recall) {
        RecallResponse response = new RecallResponse();
        response.setRecallId(recall.getRecallId());
        response.setBrand(recall.getModel().getBrand().getBrandName());
        response.setModel(recall.getModel().getModelName());
        response.setRecallDate(recall.getRecallDate());
        response.setProdFrom(recall.getProdFrom());
        response.setProdTo(recall.getProdTo());
        response.setReason(recall.getReason());
        response.setRecallCount(recall.getRecallCount());
        response.setCorrectionCount(recall.getCorrectionCount());
        response.setCorrectionRate(recall.getCorrectionRate());
        
        if (recall.getKeywords() != null) {
            response.setKeywords(recall.getKeywords().stream()
                    .map(k -> k.getKeywordText())
                    .collect(Collectors.toList()));
        }
        
        return response;
    }
}

