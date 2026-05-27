from django.urls import path

from .views import (
    RegisterView,
    LoginView,
    UserProfileView,
    ForgotPasswordView,
    VerifyOTPView,
    UpdateProfileView,
    ProfileView,
    UserListView,
    UserUpdateView,
    UserDeleteView,
)

urlpatterns = [

    path(
        'register/',
        RegisterView.as_view()
    ),

    path(
        'login/',
        LoginView.as_view()
    ),

    path(
        'forgot-password/',
        ForgotPasswordView.as_view()
    ),

    path(
        'verify-otp/',
        VerifyOTPView.as_view()
    ),

    path(
        'update-profile/',
        UpdateProfileView.as_view()
    ),

    path(
        'profile/',
        ProfileView.as_view()
    ),

    path(
        'users/',
        UserListView.as_view()
    ),

    path(
        'users/<uuid:pk>/',
        UserUpdateView.as_view()
    ),

    path(
        'users/delete/<uuid:pk>/',
        UserDeleteView.as_view()
    ),
]