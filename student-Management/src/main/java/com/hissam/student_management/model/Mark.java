package com.hissam.student_management.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(uniqueConstraints = @UniqueConstraint(columnNames = { "student_id", "subject" }))
public class Mark {

    /**
     * The unique identifier for the mark entry.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * the mark associated with student
     */
    @ManyToOne
    @JoinColumn(name = "student_id")
    @JsonBackReference
    private Student student;

    /**
     * The subject for which the mark is recorded.
     */
    private String subject;

    /**
     * The marks obtained in different assessments.
     */
    private Integer quarterlyMarks;
    private Integer halfYearlyMarks;
    private Integer finalMarks;
}
