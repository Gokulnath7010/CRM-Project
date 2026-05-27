from rest_framework.response import Response

from rest_framework.views import APIView

from rest_framework.permissions import AllowAny, IsAuthenticated

from rest_framework_simplejwt.tokens import RefreshToken

from django.contrib.auth import authenticate

from .models import User

from .serializers import (

    UserSerializer,

    RegisterSerializer
)

from django.core.mail import send_mail

from django.core.cache import cache

from .otp import generate_otp

from django.conf import settings

from rest_framework.parsers import (MultiPartParser,FormParser)

from rest_framework import generics

class RegisterView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = RegisterSerializer(
            data=request.data
        )

        if serializer.is_valid():

            user = serializer.save()

            refresh = RefreshToken.for_user(user)

            return Response({

                "message": "User registered successfully",

                "access": str(refresh.access_token),

                "refresh": str(refresh),

                "username": user.username,

                "role": user.role,
            })

        return Response(
            serializer.errors,
            status=400
        )


class LoginView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        username = request.data.get("username")

        password = request.data.get("password")

        user = authenticate(
            username=username,
            password=password
        )

        if user is not None:

            refresh = RefreshToken.for_user(user)

            return Response({

                "access":
                    str(refresh.access_token),

                "refresh":
                    str(refresh),

                "username":
                    user.username,

                "role":
                    user.role,

                "profile_picture":

                    user.profile_picture.url

                    if user.profile_picture

                    else None,
            })

        return Response({

            "error": "Invalid Credentials"

        }, status=401)


class UserProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        return Response({

            "id": str(user.id),

            "username": user.username,

            "email": user.email,

            "role": user.role,
        })
    

class ForgotPasswordView(APIView):

    permission_classes = []

    def post(self, request):

        email = request.data.get(
            'email'
        )

        try:

            user = User.objects.get(
                email=email
            )

        except User.DoesNotExist:

            return Response({

                "error":
                    "User not found"
            }, status=404)

        otp = generate_otp()

        cache.set(
            email,
            otp,
            timeout=300
        )

        send_mail(

            'Zenjade ERP OTP',

            f'Your OTP is {otp}', settings.EMAIL_HOST_USER,

            [email],
        )

        return Response({

            "message":
                "OTP sent successfully"
        })
    
class VerifyOTPView(APIView):

    permission_classes = []

    def post(self, request):

        email = request.data.get(
            'email'
        )

        otp = request.data.get(
            'otp'
        )

        cached_otp = cache.get(email)

        if cached_otp == otp:

            return Response({

                "message":
                    "OTP verified"
            })

        return Response({

            "error":
                "Invalid OTP"
        }, status=400)
    
class UpdateProfileView(APIView):

    permission_classes = [IsAuthenticated]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    def put(self, request):

        user = request.user

        phone = request.data.get("phone")

        department = request.data.get(
            "department"
        )

        if phone is not None:

            user.phone = phone

        if department is not None:

            user.department = department

        if "profile_picture" in request.FILES:

            user.profile_picture = (
                request.FILES[
                    "profile_picture"
                ]
            )

        user.save()

        return Response({

            "message":
                "Profile updated successfully"
        })
    
class ProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = User.objects.get(
            id=request.user.id
        )

        data = {

            "id": user.id,

            "username": user.username,

            "email": user.email,

            "role": user.role,

            "phone": user.phone,

            "department": user.department,

            "profile_picture":

                user.profile_picture.url

                if user.profile_picture

                else None,
        }

        return Response(data)
    
class UserListView(
    generics.ListAPIView
):

    queryset = User.objects.all()

    serializer_class = UserSerializer

    permission_classes = [
        IsAuthenticated
    ]


class UserUpdateView(
    generics.UpdateAPIView
):

    queryset = User.objects.all()

    serializer_class = UserSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def update(

        self,

        request,

        *args,

        **kwargs
    ):

        user = self.get_object()

        # PROTECT GOKUL

        if (
            user.username.lower()
            == "gokul"
        ):

            request.data._mutable = True

            request.data["role"] = (
                "SUPERADMIN"
            )

        return super().update(

            request,

            *args,

            **kwargs
        )


class UserDeleteView(
    generics.DestroyAPIView
):

    queryset = User.objects.all()

    serializer_class = UserSerializer

    permission_classes = [
        IsAuthenticated
    ]