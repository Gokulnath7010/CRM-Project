from django.db import models
import uuid

from companies.models import Company


class Employee(models.Model):

    DEPARTMENT_CHOICES = (
        ('HR', 'HR'),
        ('SALES', 'Sales'),
        ('IT', 'IT'),
        ('SUPPORT', 'Support'),
        ('MARKETING', 'Marketing'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name='employees',
        null=True,
        blank=True
    )

    employee_name = models.CharField(max_length=255)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=20)

    profile_image = models.ImageField(
        upload_to='employees/',
        null=True,
        blank=True
    )

    department = models.CharField(
        max_length=100,
        choices=DEPARTMENT_CHOICES,
    )

    designation = models.CharField(max_length=255)

    salary = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    joining_date = models.DateField()

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.employee_name