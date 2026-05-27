from django.db import models

import uuid


class Product(models.Model):

    CATEGORY_CHOICES = (
        ('ELECTRONICS', 'Electronics'),
        ('SOFTWARE', 'Software'),
        ('HARDWARE', 'Hardware'),
        ('SERVICES', 'Services'),
    )

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    product_name = models.CharField(
        max_length=255
    )

    sku = models.CharField(
        max_length=100,
        unique=True
    )

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default='SOFTWARE'
    )

    quantity = models.IntegerField()

    price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    reorder_level = models.IntegerField(
        default=10
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def low_stock(self):

        return self.quantity <= self.reorder_level

    def __str__(self):

        return self.product_name