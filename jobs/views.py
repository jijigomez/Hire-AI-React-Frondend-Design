from django.shortcuts import render

# Create your views here.

from rest_framework import viewsets
from .models import Job
from .serializers import JobSerializer
from .permissions import IsRecruiterOrReadOnly


class JobViewSet(viewsets.ModelViewSet):

    serializer_class = JobSerializer

    permission_classes = [IsRecruiterOrReadOnly]

    def get_queryset(self):
        return Job.objects.filter(
            is_active=True
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(recruiter=self.request.user)
