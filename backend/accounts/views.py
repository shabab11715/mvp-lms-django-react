import secrets
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import PasswordResetToken
from .serializers import RegisterSerializer, UserMeSerializer, UpdateProfileSerializer

User = get_user_model()

@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    ser = RegisterSerializer(data=request.data)
    ser.is_valid(raise_exception=True)
    user = ser.save()
    return Response(UserMeSerializer(user).data, status=status.HTTP_201_CREATED)

@api_view(["GET"])
def me(request):
    return Response(UserMeSerializer(request.user).data)

@api_view(["PUT"])
def update_profile(request):
    ser = UpdateProfileSerializer(instance=request.user, data=request.data, partial=True)
    ser.is_valid(raise_exception=True)
    ser.save()
    return Response(UserMeSerializer(request.user).data)

@api_view(["POST"])
@permission_classes([AllowAny])
def forgot_password(request):
    email = (request.data.get("email") or "").strip()
    if not email:
        return Response({"detail": "Email is required."}, status=400)

    user = User.objects.filter(email=email).first()
    # Always return success (avoid leaking which emails exist)
    if not user:
        return Response({"detail": "If the email exists, a reset token was created."})

    token = secrets.token_hex(32)
    PasswordResetToken.objects.create(user=user, token=token)

    # For assignment MVP: return token in response.
    # In real apps: email this token via SMTP/template.
    return Response({"detail": "Reset token created.", "token": token})

@api_view(["POST"])
@permission_classes([AllowAny])
def reset_password(request):
    token = (request.data.get("token") or "").strip()
    new_password = request.data.get("new_password") or ""

    if not token or not new_password:
        return Response({"detail": "token and new_password are required."}, status=400)

    prt = PasswordResetToken.objects.filter(token=token, used=False).first()
    if not prt:
        return Response({"detail": "Invalid token."}, status=400)

    user = prt.user
    user.set_password(new_password)
    user.save()

    prt.used = True
    prt.save()

    return Response({"detail": "Password reset successful."})
