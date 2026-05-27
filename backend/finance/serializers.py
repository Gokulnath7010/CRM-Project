from rest_framework import serializers

from .models import Invoice


class InvoiceSerializer(serializers.ModelSerializer):

    total = serializers.SerializerMethodField()

    class Meta:

        model = Invoice

        fields = '__all__'

    def get_total(self, obj):

        return obj.total_amount()