from rest_framework import serializers
from .models import CourseCategory, Course, Enrollment

class CourseCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseCategory
        fields = ["id", "name"]

class CourseSerializer(serializers.ModelSerializer):
    instructor_username = serializers.CharField(source="instructor.username", read_only=True)

    class Meta:
        model = Course
        fields = ["id", "title", "description", "category", "instructor", "instructor_username", "created_at"]
        read_only_fields = ["instructor", "created_at"]

class EnrollmentSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source="course.title", read_only=True)

    class Meta:
        model = Enrollment
        fields = ["id", "student", "course", "course_title", "enrolled_at"]
        read_only_fields = ["student", "enrolled_at"]
