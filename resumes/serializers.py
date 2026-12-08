
from pathlib import Path

from rest_framework import serializers

from .models import Resume


class ResumeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Resume
        fields = [
            'id',
            'resume_file',
            'original_filename',
            'full_name',
            'email',
            'phone',
            'skills',
            'experience_years',
            'education',
            'status',
            'uploaded_at',
        ]

        read_only_fields = [
            'original_filename',
            'full_name',
            'email',
            'phone',
            'skills',
            'experience_years',
            'education',
            'status',
            'uploaded_at',
        ]

    def validate_resume_file(self, file):

        allowed_extensions = ['.pdf', '.docx']

        extension = Path(file.name).suffix.lower()

        if extension not in allowed_extensions:
            raise serializers.ValidationError(
                "Only PDF and DOCX files are allowed."
            )

        if file.size > 5 * 1024 * 1024:
            raise serializers.ValidationError(
                "Maximum resume size is 5 MB."
            )

        return file
