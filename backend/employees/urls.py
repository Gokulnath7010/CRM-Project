from django.urls import path

from .views import (
    EmployeeListCreateView,
    EmployeeDetailView,
)

urlpatterns = [
    path('', EmployeeListCreateView.as_view()),
    path('<uuid:pk>/', EmployeeDetailView.as_view()),
]