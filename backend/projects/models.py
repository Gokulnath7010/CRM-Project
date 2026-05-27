from django.db import models

import uuid

from django.conf import settings


class Project(models.Model):

    STATUS_CHOICES = (
        ('PLANNING', 'Planning'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
    )

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    name = models.CharField(max_length=255)

    description = models.TextField()

    manager = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='managed_projects'
    )

    team_members = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='projects'
    )

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='PLANNING'
    )

    start_date = models.DateField()

    end_date = models.DateField()

    completion_percentage = models.IntegerField(
        default=0
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):

        return self.name