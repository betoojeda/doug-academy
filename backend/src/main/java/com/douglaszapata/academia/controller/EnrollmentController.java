package com.douglaszapata.academia.controller;

import com.douglaszapata.academia.dto.EnrollmentRequestDto;
import com.douglaszapata.academia.model.Enrollment;
import com.douglaszapata.academia.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    @PostMapping
    public ResponseEntity<Enrollment> enrollInCourse(@RequestBody EnrollmentRequestDto enrollmentRequest) throws Exception {
        Enrollment newEnrollment = enrollmentService.enrollUserInCourse(enrollmentRequest);
        return ResponseEntity.ok(newEnrollment);
    }
}
