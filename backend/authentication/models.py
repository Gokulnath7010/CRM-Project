from django.db import models

from django.contrib.auth.models import (
    AbstractUser
)

import uuid

from companies.models import Company


class User(AbstractUser):

    ROLE_CHOICES = (

        ('SUPERADMIN', 'Super Admin'),

        ('COMPANYADMIN', 'Company Admin'),

        ('MANAGER', 'Manager'),

        ('SALES', 'Sales'),

        ('HR', 'HR'),

        ('EMPLOYEE', 'Employee'),

        ('SUPPORT', 'Support'),

        ('VIEWER', 'Viewer'),
    )

    id = models.UUIDField(

        primary_key=True,

        default=uuid.uuid4,

        editable=False
    )

    company = models.ForeignKey(

        Company,

        on_delete=models.CASCADE,

        related_name='users',

        null=True,

        blank=True
    )

    profile_picture = models.ImageField(

        upload_to='profiles/',

        null=True,

        blank=True
    )

    phone = models.CharField(

        max_length=20,

        blank=True,

        null=True
    )

    department = models.CharField(

        max_length=100,

        blank=True,

        null=True
    )

    role = models.CharField(

        max_length=50,

        choices=ROLE_CHOICES,

        default='EMPLOYEE'
    )

    created_at = models.DateTimeField(

        auto_now_add=True
    )

    is_active_user = models.BooleanField(
        default=True
    )

    def __str__(self):

        return self.username