package com.hissam.student_management.dto;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MarksheetDTO {
    
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private String className;
    private String term;
    private List<SubjectMark> subjects;
    private Integer totalMarks;
    private TermResult quarterlyResult;
    private TermResult halfYearlyResult;
    private TermResult finalResult;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class SubjectMark {
        private String subject;
        private Integer quarterlyMarks;
        private Integer halfYearlyMarks;
        private Integer finalMarks;
        private Integer total;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class TermResult {
        private String termName;
        private List<SubjectScore> scores;
        private Integer total;
        private Integer maxMarks;
        
        @Data
        @AllArgsConstructor
        @NoArgsConstructor
        public static class SubjectScore {
            private String subject;
            private Integer marks;
        }
    }
}
