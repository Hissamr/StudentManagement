package com.hissam.student_management.repository;

import com.hissam.student_management.model.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    
    /**
     * Find all marks for a given student ID.
     *
     * @param studentId the ID of the student
     * @return a list of Mark entities associated with the student
     */
    List<Mark> findByStudentId(Long studentId);

    /**
     * Find a mark entry by student ID and subject.
     *
     * @param studentId the ID of the student
     * @param subject the subject name
     * @return an Optional containing the Mark entity if found, or empty if not found
     */
    Optional<Mark> findByStudentIdAndSubject(Long studentId, String subject);
    
}
