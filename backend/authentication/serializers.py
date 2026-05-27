from rest_framework import serializers
from django.contrib.auth import get_user_model
from companies.models import Company

User = get_user_model()


class RegisterSerializer(
    serializers.ModelSerializer
):

    password = serializers.CharField(
            write_only=True
        )

    class Meta:

        model = User

        fields = [

            'username',

            'email',

            'password',

            'phone',
        ]

    def create(

        self,

        validated_data
    ):

        password = validated_data.pop(
                'password'
            )

        user = User(

            **validated_data
        )

        # DEFAULT ROLE

        user.role = "VIEWER"

        user.set_password(
            password
        )

        user.save()

        return user

class UserSerializer(
    serializers.ModelSerializer
):
    

    class Meta:

        model = User

        fields = [

            'id',

            'username',

            'email',

            'role',

            'profile_picture',

            'phone',

            'department',

            'is_active_user',
        ]