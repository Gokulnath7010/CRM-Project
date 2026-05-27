from rest_framework import serializers

from .models import Lead


class LeadSerializer(

    serializers.ModelSerializer
):

    assigned_to_name = serializers.CharField(

        source='assigned_to.username',

        read_only=True
    )

    created_by_name = serializers.CharField(

        source='created_by.username',

        read_only=True
    )

    class Meta:

        model = Lead

        fields = [

            'id',

            'name',

            'email',

            'phone',

            'company',

            'source',

            'status',

            'stage',

            'deal_value',

            'assigned_to',

            'assigned_to_name',

            'created_by',

            'created_by_name',

            'notes',

            'created_at',

            'updated_at',
        ]

        read_only_fields = [

            'id',

            'created_by',

            'created_by_name',

            'created_at',

            'updated_at',
        ]