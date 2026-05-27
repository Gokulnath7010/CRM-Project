from rest_framework import generics

from rest_framework.permissions import (
    IsAuthenticated
)

from .models import Lead

from .serializers import (
    LeadSerializer
)


class LeadListCreateView(

    generics.ListCreateAPIView
):

    serializer_class = LeadSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Lead.objects.select_related(

            'assigned_to',

            'created_by'
        ).all()

    def perform_create(

        self,

        serializer
    ):

        serializer.save(

            created_by=self.request.user
        )


class LeadDetailView(

    generics.RetrieveUpdateDestroyAPIView
):

    serializer_class = LeadSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Lead.objects.select_related(

            'assigned_to',

            'created_by'
        ).all()