from rest_framework import viewsets

from rest_framework.permissions import IsAuthenticated

from .models import Task

from .serializers import TaskSerializer

from auditlog.models import (ActivityLog)

class TaskViewSet(viewsets.ModelViewSet):

    serializer_class = TaskSerializer

    permission_classes = [IsAuthenticated]

    queryset = Task.objects.all().order_by('-created_at')

    def perform_create(self, serializer):

        task = serializer.save()

        ActivityLog.objects.create(

            user=self.request.user,

            action=f"Created task: {task.title}"
        )

