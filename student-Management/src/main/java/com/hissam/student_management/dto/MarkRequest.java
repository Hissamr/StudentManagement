package com.hissam.student_management.dto;

import lombok.Data;

@Data
public class MarkRequest {

    private String subject;
    private String term; // "QUARTERLY", "HALF_YEARLY", "FINAL"
    private Integer marks;
    
}
