package com.douglaszapata.academia.service;

import com.douglaszapata.academia.dto.EnrollmentRequestDto;
import com.douglaszapata.academia.model.Course;
import com.douglaszapata.academia.model.Enrollment;
import com.douglaszapata.academia.model.User;
import com.douglaszapata.academia.repository.CourseRepository;
import com.douglaszapata.academia.repository.EnrollmentRepository;
import com.douglaszapata.academia.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    public Enrollment enrollUserInCourse(EnrollmentRequestDto enrollmentRequest) throws Exception {
        User user = userRepository.findById(enrollmentRequest.getUserId())
                .orElseThrow(() -> new Exception("User not found"));

        Course course = courseRepository.findById(enrollmentRequest.getCourseId())
                .orElseThrow(() -> new Exception("Course not found"));

        enrollmentRepository.findByUserIdAndCourseId(user.getId(), course.getId()).ifPresent(e -> {
            throw new IllegalStateException("User is already enrolled in this course");
        });

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);
        enrollment.setProgress(0);

        return enrollmentRepository.save(enrollment);
    }
}
