from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.decorators import permission_classes
from django.contrib.auth import authenticate
from .models import User


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):

    name = request.data.get('name')
    email = request.data.get('email')
    phone = request.data.get('phone')
    password = request.data.get('password')

    if not all([name, email, phone, password]):
        return Response(
            {"error": "All fields are required"},
            status=400
        )

    if User.objects.filter(email=email).exists():
        return Response(
            {"error": "Email already registered"},
            status=400
        )

    user = User.objects.create_user(
        username=email,
        first_name=name,
        email=email,
        phone=phone,
        password=password
    )

    return Response({
        "message": "Registration successful",
        "user": {
            "name": user.first_name,
            "email": user.email,
            "phone": user.phone
        }
    }, status=201)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):

    email = request.data.get('email')
    password = request.data.get('password')

    user = authenticate(
        username=email,
        password=password
    )

    if user is None:
        return Response(
            {"error": "Invalid email or password"},
            status=400
        )

    return Response({
        "message": "Login successful",
        "user": {
            "name": user.first_name,
            "email": user.email,
            "phone": user.phone
        }
    })