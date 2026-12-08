
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UserProfile


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    role = serializers.ChoiceField(
        choices=['candidate', 'recruiter']
    )

    company_name = serializers.CharField(
        required=False,
        allow_blank=True
    )

    class Meta:
        model = User
        fields = [
            'username',
            'email',
            'password',
            'role',
            'company_name'
        ]

    def create(self, validated_data):

        role = validated_data.pop('role')
        company_name = validated_data.pop('company_name', '')

        user = User.objects.create_user(
            **validated_data
        )

        UserProfile.objects.create(
            user=user,
            role=role,
            full_name=user.username,
            company_name=company_name
        )

        return user


class UserProfileSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    email = serializers.EmailField(
        source='user.email',
        read_only=True
    )

    class Meta:
        model = UserProfile
        fields = [
            'username',
            'email',
            'role',
            'full_name',
            'phone',
            'company_name'
        ]
