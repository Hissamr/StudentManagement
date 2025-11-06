package com.hissam.student_management.controller;

import com.hissam.student_management.dto.MarkRequest;
import com.hissam.student_management.dto.MarksheetDTO;
import com.hissam.student_management.model.Mark;
import com.hissam.student_management.model.Student;
import com.hissam.student_management.service.StudentService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;

    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student) {
        return studentService.addStudent(student);
    }

    @GetMapping("/students")
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @PostMapping("/students/{studentId}/marks")
    public Mark addMarks(@PathVariable Long studentId, @RequestBody MarkRequest request) {
        return studentService.addMarks(studentId, request);
    }

    @GetMapping("/students/{studentId}/marksheet")
    public MarksheetDTO getMarksheet(@PathVariable Long studentId,
            @RequestParam String term) {
        return studentService.getMarksheet(studentId, term);
    }

    @GetMapping("/students/{studentId}/marksheet/combined")
    public MarksheetDTO getCombinedMarksheet(@PathVariable Long studentId) {
        return studentService.getCombinedMarksheet(studentId);
    }

}
