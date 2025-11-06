package com.hissam.student_management.service;

import com.hissam.student_management.repository.StudentRepository;
import com.hissam.student_management.dto.MarkRequest;
import com.hissam.student_management.dto.MarksheetDTO;
import com.hissam.student_management.model.Mark;
import com.hissam.student_management.model.Student;
import com.hissam.student_management.repository.MarkRepository;

import java.util.stream.Collectors;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentService {

    /**
     * Repository for managing Student entities.
     */
    private final StudentRepository studentRepository;

    /**
     * Repository for managing Mark entities.
     */
    private final MarkRepository markRepository;

    /**
     * Adds a new student to the system.
     *
     * @param student the Student entity to be added
     * @return the saved Student entity
     */
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Mark addMarks(Long studentId, MarkRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Find existing mark for this subject or create new one
        Optional<Mark> existingMark = markRepository.findByStudentIdAndSubject(studentId, request.getSubject());
        Mark mark;

        if (existingMark.isPresent()) {
            mark = existingMark.get();
        } else {
            mark = new Mark();
            mark.setStudent(student);
            mark.setSubject(request.getSubject());
        }

        // Update marks based on term
        switch (request.getTerm()) {
            case "QUARTERLY":
                mark.setQuarterlyMarks(request.getMarks());
                break;
            case "HALF_YEARLY":
                mark.setHalfYearlyMarks(request.getMarks());
                break;
            case "FINAL":
                mark.setFinalMarks(request.getMarks());
                break;
        }

        return markRepository.save(mark);
    }

    public MarksheetDTO getMarksheet(Long studentId, String term) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        List<Mark> marks = markRepository.findByStudentId(studentId);

        MarksheetDTO dto = new MarksheetDTO();
        dto.setStudentId(student.getId());
        dto.setStudentName(student.getName());
        dto.setRollNumber(student.getRollNumber());
        dto.setClassName(student.getClassName());
        dto.setTerm(term);

        // Create TermResult objects for each term
        MarksheetDTO.TermResult quarterlyResult = null;
        MarksheetDTO.TermResult halfYearlyResult = null;
        MarksheetDTO.TermResult finalResult = null;

        // Quarterly Results
        List<MarksheetDTO.TermResult.SubjectScore> quarterlyScores = marks.stream()
                .filter(mark -> mark.getQuarterlyMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getQuarterlyMarks()))
                .collect(Collectors.toList());

        if (!quarterlyScores.isEmpty()) {
            int quarterlyTotal = quarterlyScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks)
                    .sum();
            int quarterlyMaxMarks = quarterlyScores.size() * 100;
            quarterlyResult = new MarksheetDTO.TermResult(
                    "Quarterly Examination",
                    quarterlyScores,
                    quarterlyTotal,
                    quarterlyMaxMarks);
        }

        // Half Yearly Results
        List<MarksheetDTO.TermResult.SubjectScore> halfYearlyScores = marks.stream()
                .filter(mark -> mark.getHalfYearlyMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getHalfYearlyMarks()))
                .collect(Collectors.toList());

        if (!halfYearlyScores.isEmpty()) {
            int halfYearlyTotal = halfYearlyScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks)
                    .sum();
            int halfYearlyMaxMarks = halfYearlyScores.size() * 100;
            halfYearlyResult = new MarksheetDTO.TermResult(
                    "Half Yearly Examination",
                    halfYearlyScores,
                    halfYearlyTotal,
                    halfYearlyMaxMarks);
        }

        // Final Results
        List<MarksheetDTO.TermResult.SubjectScore> finalScores = marks.stream()
                .filter(mark -> mark.getFinalMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getFinalMarks()))
                .collect(Collectors.toList());

        if (!finalScores.isEmpty()) {
            int finalTotal = finalScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks).sum();
            int finalMaxMarks = finalScores.size() * 100;
            finalResult = new MarksheetDTO.TermResult(
                    "Final Examination",
                    finalScores,
                    finalTotal,
                    finalMaxMarks);
        }

        dto.setQuarterlyResult(quarterlyResult);
        dto.setHalfYearlyResult(halfYearlyResult);
        dto.setFinalResult(finalResult);

        return dto;
    }

    public MarksheetDTO getCombinedMarksheet(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        List<Mark> marks = markRepository.findByStudentId(studentId);

        MarksheetDTO dto = new MarksheetDTO();
        dto.setStudentId(student.getId());
        dto.setStudentName(student.getName());
        dto.setRollNumber(student.getRollNumber());
        dto.setClassName(student.getClassName());
        dto.setTerm("COMBINED");

        // Quarterly Results
        List<MarksheetDTO.TermResult.SubjectScore> quarterlyScores = marks.stream()
                .filter(mark -> mark.getQuarterlyMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getQuarterlyMarks()))
                .collect(Collectors.toList());

        if (!quarterlyScores.isEmpty()) {
            int quarterlyTotal = quarterlyScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks)
                    .sum();
            int quarterlyMaxMarks = quarterlyScores.size() * 100;
            dto.setQuarterlyResult(new MarksheetDTO.TermResult(
                    "Quarterly Examination",
                    quarterlyScores,
                    quarterlyTotal,
                    quarterlyMaxMarks));
        }

        // Half Yearly Results
        List<MarksheetDTO.TermResult.SubjectScore> halfYearlyScores = marks.stream()
                .filter(mark -> mark.getHalfYearlyMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getHalfYearlyMarks()))
                .collect(Collectors.toList());

        if (!halfYearlyScores.isEmpty()) {
            int halfYearlyTotal = halfYearlyScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks)
                    .sum();
            int halfYearlyMaxMarks = halfYearlyScores.size() * 100;
            dto.setHalfYearlyResult(new MarksheetDTO.TermResult(
                    "Half Yearly Examination",
                    halfYearlyScores,
                    halfYearlyTotal,
                    halfYearlyMaxMarks));
        }

        // Final Results
        List<MarksheetDTO.TermResult.SubjectScore> finalScores = marks.stream()
                .filter(mark -> mark.getFinalMarks() != null)
                .map(mark -> new MarksheetDTO.TermResult.SubjectScore(
                        mark.getSubject(),
                        mark.getFinalMarks()))
                .collect(Collectors.toList());

        if (!finalScores.isEmpty()) {
            int finalTotal = finalScores.stream().mapToInt(MarksheetDTO.TermResult.SubjectScore::getMarks).sum();
            int finalMaxMarks = finalScores.size() * 100;
            dto.setFinalResult(new MarksheetDTO.TermResult(
                    "Final Examination",
                    finalScores,
                    finalTotal,
                    finalMaxMarks));
        }

        return dto;
    }
}
