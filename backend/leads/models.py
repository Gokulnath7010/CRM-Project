from django.db import models

import uuid

from django.conf import settings


class Lead(models.Model):

    STATUS_CHOICES = (

        ('NEW', 'New'),

        ('CONTACTED', 'Contacted'),

        ('QUALIFIED', 'Qualified'),

        ('LOST', 'Lost'),

        ('WON', 'Won'),
    )

    PIPELINE_STAGES = (

        ('NEW', 'New'),

        ('QUALIFIED', 'Qualified'),

        ('PROPOSAL', 'Proposal'),

        ('NEGOTIATION', 'Negotiation'),

        ('WON', 'Won'),

        ('LOST', 'Lost'),
    )

    id = models.UUIDField(

        primary_key=True,

        default=uuid.uuid4,

        editable=False
    )

    name = models.CharField(
        max_length=255
    )

    email = models.EmailField()

    phone = models.CharField(
        max_length=20
    )

    company = models.CharField(
        max_length=255
    )

    source = models.CharField(
        max_length=100
    )

    status = models.CharField(

        max_length=20,

        choices=STATUS_CHOICES,

        default='NEW'
    )

    stage = models.CharField(

        max_length=30,

        choices=PIPELINE_STAGES,

        default='NEW'
    )

    deal_value = models.DecimalField(

        max_digits=12,

        decimal_places=2,

        default=0
    )

    assigned_to = models.ForeignKey(

        settings.AUTH_USER_MODEL,

        on_delete=models.SET_NULL,

        null=True,

        blank=True,

        related_name='assigned_leads'
    )

    created_by = models.ForeignKey(

        settings.AUTH_USER_MODEL,

        on_delete=models.CASCADE,

        related_name='created_leads'
    )

    notes = models.TextField(

        blank=True,

        null=True
    )

    created_at = models.DateTimeField(

        auto_now_add=True
    )

    updated_at = models.DateTimeField(

        auto_now=True
    )

    class Meta:

        ordering = ['-created_at']

    def __str__(self):

        return self.name