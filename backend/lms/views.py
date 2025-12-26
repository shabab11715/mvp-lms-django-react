from django.contrib.auth import get_user_model
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import CourseCategory, Course, Enrollment
from .serializers import CourseCategorySerializer, CourseSerializer, EnrollmentSerializer
from .permissions import IsAdmin, IsInstructorOrAdmin, IsStudent

User = get_user_model()

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = CourseCategory.objects.all().order_by("name")
    serializer_class = CourseCategorySerializer

    def get_permissions(self):
        # Admin can manage categories, others read only
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsAdmin()]
        return [AllowAny()]

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all().order_by("-created_at")
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return [AllowAny()]

    def perform_create(self, serializer):
        # Instructor creates their own course
        serializer.save(instructor=self.request.user)

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        # Instructors see their own courses in management views if needed
        if user.is_authenticated and user.role == "instructor" and self.action in ("list",):
            # listing is public anyway, keep as full list
            return qs
        return qs

class EnrollmentViewSet(viewsets.ModelViewSet):
    queryset = Enrollment.objects.select_related("course", "student").all().order_by("-enrolled_at")
    serializer_class = EnrollmentSerializer

    def get_permissions(self):
        if self.action == "create":
            return [IsStudent()]
        if self.action in ("destroy",):
            # student can drop, admin can delete
            return []
        # admin can view enrollments
        return [IsAdmin()]

    def create(self, request, *args, **kwargs):
        if request.user.role != "student":
            return Response({"detail": "Only students can enroll."}, status=403)

        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        enrollment = Enrollment.objects.create(
            student=request.user,
            course=ser.validated_data["course"],
        )
        return Response(EnrollmentSerializer(enrollment).data, status=status.HTTP_201_CREATED)

@api_view(["GET"])
def dashboard_summary(request):
    if not request.user.is_authenticated:
        return Response({"detail": "Unauthorized"}, status=401)

    # Admin dashboard
    if request.user.role == "admin":
        total_users = User.objects.count()
        total_courses = Course.objects.count()
        total_enrollments = Enrollment.objects.count()

        role_counts = {
            "admin": User.objects.filter(role="admin").count(),
            "instructor": User.objects.filter(role="instructor").count(),
            "student": User.objects.filter(role="student").count(),
        }

        return Response({
            "total_users": total_users,
            "total_courses": total_courses,
            "total_enrollments": total_enrollments,
            "role_counts": role_counts,
        })

    # Instructor dashboard
    if request.user.role == "instructor":
        my_courses = Course.objects.filter(instructor=request.user).count()
        my_enrollments = Enrollment.objects.filter(course__instructor=request.user).count()
        return Response({
            "my_courses": my_courses,
            "my_enrollments": my_enrollments,
        })

    # Student dashboard
    if request.user.role == "student":
        my_enrollments = Enrollment.objects.filter(student=request.user).count()
        return Response({
            "my_enrollments": my_enrollments,
        })

    return Response({"detail": "Unknown role."}, status=400)
