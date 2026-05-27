from django.db import models
import uuid

from companies.models import Company


class Customer(models.Model):

    STATUS_CHOICES = (
        ('NEW', 'New'),
        ('ACTIVE', 'Active'),
        ('INACTIVE', 'Inactive'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name='customers',
        null=True,
        blank=True
    )

    customer_name = models.CharField(max_length=255)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=20)

    industry = models.CharField(max_length=255)

    status = models.CharField(
        max_length=50,
        choices=STATUS_CHOICES,
        default='NEW'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.customer_name