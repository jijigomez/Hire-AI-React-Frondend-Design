from django.contrib import admin

# Register your models here.
from .models import Resume, ResumeAnalysis

admin.site.register(Resume)
admin.site.register(ResumeAnalysis)