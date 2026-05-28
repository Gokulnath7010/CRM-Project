from rest_framework import generics

from rest_framework.permissions import (
    IsAuthenticated
)

from .models import Lead

from .serializers import (
    LeadSerializer
)

from activity.services import (
    create_activity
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

        lead = serializer.save(

            created_by=self.request.user
        )

        create_activity(

            user=self.request.user,

            activity_type='LEAD',

            title='Lead Created',

            description=f'Created lead {lead.name}',

            metadata={

                'lead_id': str(lead.id),

                'company': lead.company,

                'status': lead.status,

                'stage': lead.stage,
            }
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

    def perform_update(

        self,

        serializer
    ):

        lead = serializer.save()

        create_activity(

            user=self.request.user,

            activity_type='LEAD',

            title='Lead Updated',

            description=f'Updated lead {lead.name}',

            metadata={

                'lead_id': str(lead.id),

                'company': lead.company,

                'status': lead.status,

                'stage': lead.stage,
            }
        )

    def perform_destroy(

        self,

        instance
    ):

        create_activity(

            user=self.request.user,

            activity_type='LEAD',

            title='Lead Deleted',

            description=f'Deleted lead {instance.name}',

            metadata={

                'lead_id': str(instance.id),

                'company': instance.company,
            }
        )

        instance.delete()