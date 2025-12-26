from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path("register/", views.register),
    path("login/", TokenObtainPairView.as_view()),      # returns access + refresh
    path("refresh/", TokenRefreshView.as_view()),
    path("me/", views.me),
    path("profile/", views.update_profile),
    path("password/forgot/", views.forgot_password),
    path("password/reset/", views.reset_password),
]
