from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import (
    IsAuthenticated
)

from leads.models import Lead

from tasks.models import Task


class ActivityFeedView(APIView):

    permission_classes = [
        IsAuthenticated
    ]

    def get(self, request):

        activities = []

        try:

            recent_leads = Lead.objects.order_by(
                '-created_at'
            )[:5]

            for lead in recent_leads:

                activities.append({

                    "type": "Lead",

                    "message":
                        f"New lead added: {lead.name}",

                    "time":
                        lead.created_at,
                })

        except Exception as e:

            print(e)

        try:

            recent_tasks = Task.objects.order_by(
                '-created_at'
            )[:5]

            for task in recent_tasks:

                activities.append({

                    "type": "Task",

                    "message":
                        f"Task created: {task.title}",

                    "time":
                        task.created_at,
                })

        except Exception as e:

            print(e)

        activities = sorted(

            activities,

            key=lambda x: x["time"],

            reverse=True
        )

        return Response(
            activities
        )