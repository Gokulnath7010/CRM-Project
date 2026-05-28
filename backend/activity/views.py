from rest_framework import generics

from rest_framework.permissions import (
    IsAuthenticated
)

from .models import Activity

from .serializers import (
    ActivitySerializer
)


class ActivityListView(

    generics.ListAPIView
):

    serializer_class = ActivitySerializer

    permission_classes = [
        IsAuthenticated
    ]

    queryset = Activity.objects.select_related(

        'user'
    ).all()