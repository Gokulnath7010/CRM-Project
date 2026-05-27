from rest_framework import serializers

from .models import Product


class ProductSerializer(serializers.ModelSerializer):

    low_stock_alert = serializers.SerializerMethodField()

    class Meta:

        model = Product

        fields = '__all__'

    def get_low_stock_alert(self, obj):

        return obj.low_stock()