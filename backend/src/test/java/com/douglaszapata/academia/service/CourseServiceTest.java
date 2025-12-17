package com.douglaszapata.academia.service;

import com.douglaszapata.academia.dto.CourseCreationDto;
import com.douglaszapata.academia.model.Course;
import com.douglaszapata.academia.model.User;
import com.douglaszapata.academia.repository.CourseRepository;
import com.douglaszapata.academia.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private FileStorageService fileStorageService;

    @InjectMocks
    private CourseService courseService;

    @Test
    public void testCreateCourse_Success() throws Exception {
        CourseCreationDto dto = new CourseCreationDto();
        dto.setTitle("New Course");
        dto.setDescription("Course Description");
        dto.setInstructorId(1L);

        MockMultipartFile coverImage = new MockMultipartFile("file", "test.jpg", "image/jpeg", "some-image".getBytes());

        User instructor = new User();
        instructor.setId(1L);

        when(userRepository.findById(1L)).thenReturn(Optional.of(instructor));
        when(fileStorageService.storeFile(coverImage)).thenReturn("stored-file-name.jpg");
        when(courseRepository.save(any(Course.class))).thenAnswer(i -> i.getArguments()[0]);

        Course result = courseService.createCourse(dto, coverImage);

        assertNotNull(result);
        assertEquals("New Course", result.getTitle());
        assertEquals("stored-file-name.jpg", result.getCoverImageUrl());
        assertEquals(instructor, result.getInstructor());
    }
}
