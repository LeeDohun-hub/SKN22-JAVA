package com.skn22.lemon.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecallSearchRequest {
    private String brand;
    private String model;
    private Integer year;
    private String keyword;
}

