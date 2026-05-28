from django.db import models

from django.conf import settings

import uuid


class Activity(models.Model):

    ACTIVITY_TYPES = (

        ('LEAD', 'Lead'),

        ('TASK', 'Task'),

        ('PROJECT', 'Project'),

        ('EMPLOYEE', 'Employee'),

        ('CUSTOMER', 'Customer'),

        ('INVOICE', 'Invoice'),

        ('TICKET', 'Ticket'),
    )

    id = models.UUIDField(

        primary_key=True,

        default=uuid.uuid4,

        editable=False
    )

    user = models.ForeignKey(

        settings.AUTH_USER_MODEL,

        on_delete=models.CASCADE,

        related_name='activities'
    )

    activity_type = models.CharField(

        max_length=30,

        choices=ACTIVITY_TYPES
    )

    title = models.CharField(
        max_length=255
    )

    description = models.TextField()

    metadata = models.JSONField(

        blank=True,

        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:

        ordering = ['-created_at']

    def __str__(self):

        return self.title