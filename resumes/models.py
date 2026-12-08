from django.db import models

# Create your models here.

from django.db import models
from django.contrib.auth.models import User


class Resume(models.Model):

    STATUS_CHOICES = [
        ('uploaded', 'Uploaded'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]

    candidate = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='resumes'
    )

    resume_file = models.FileField(
        upload_to='resumes/'
    )

    original_filename = models.CharField(
        max_length=255
    )

    extracted_text = models.TextField(
        blank=True
    )

    full_name = models.CharField(
        max_length=150,
        blank=True
    )

    email = models.EmailField(
        blank=True
    )

    phone = models.CharField(
        max_length=30,
        blank=True
    )

    skills = models.JSONField(
        default=list
    )

    experience_years = models.FloatField(
        default=0
    )

    education = models.JSONField(
        default=list
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='uploaded'
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.original_filename


class ResumeAnalysis(models.Model):

    resume = models.OneToOneField(
        Resume,
        on_delete=models.CASCADE,
        related_name='analysis'
    )

    technical_summary = models.TextField(
        blank=True
    )

    identified_skills = models.JSONField(
        default=list
    )

    missing_information = models.JSONField(
        default=list
    )

    analyzed_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"Analysis: {self.resume.original_filename}"
