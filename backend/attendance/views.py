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

from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Attendance


@api_view(['GET'])
def attendance_analytics(request):

    attendance_data = [

        {
            "day": "Mon",
            "attendance": 92,
        },

        {
            "day": "Tue",
            "attendance": 88,
        },

        {
            "day": "Wed",
            "attendance": 95,
        },

        {
            "day": "Thu",
            "attendance": 91,
        },

        {
            "day": "Fri",
            "attendance": 96,
        },
    ]

    return Response(
        attendance_data
    )