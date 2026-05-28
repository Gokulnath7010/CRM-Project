from django.urls import path

from .views import (
    AttendanceListCreateView,
    AttendanceDetailView,
    attendance_analytics,
)

urlpatterns = [
    path('', AttendanceListCreateView.as_view()),
    path('<uuid:pk>/', AttendanceDetailView.as_view()),
    path(
        'analytics/', attendance_analytics),
]