from rest_framework import generics, permissions

from .models import Attendance
from .serializers import AttendanceSerializer


class AttendanceListCreateView(generics.ListCreateAPIView):

    queryset = Attendance.objects.all()

    serializer_class = AttendanceSerializer

    permission_classes = [permissions.IsAuthenticated]


class AttendanceDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Attendance.objects.all()

    serializer_class = AttendanceSerializer

    permission_classes = [permissions.IsAuthenticated]