from django.shortcuts import render

# Create your views here.

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Resume, ResumeAnalysis
from .serializers import ResumeSerializer
from .services import analyze_resume


class ResumeUploadView(generics.CreateAPIView):

    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        profile = getattr(request.user, 'profile', None)

        if profile is None or profile.role != 'candidate':
            return Response(
                {"error": "Only candidates can upload resumes."},
                status=status.HTTP_403_FORBIDDEN
            )

        resume = serializer.save(
            candidate=request.user,
            original_filename=request.FILES[
                'resume_file'
            ].name
        )

        try:

            result = analyze_resume(
                resume.resume_file.path
            )

            resume.extracted_text = result['extracted_text']
            resume.full_name = result['full_name']
            resume.email = result['email']
            resume.phone = result['phone']
            resume.skills = result['skills']
            resume.status = 'completed'

            resume.save()

            ResumeAnalysis.objects.create(
                resume=resume,
                identified_skills=result['skills'],
                technical_summary=(
                    "Detected technical skills: "
                    + ", ".join(result['skills'])
                )
            )

            return Response(
                ResumeSerializer(resume).data,
                status=status.HTTP_201_CREATED
            )

        except Exception as error:

            resume.status = 'failed'
            resume.save(update_fields=['status'])

            return Response(
                {
                    "error": "Resume processing failed.",
                    "details": str(error)
                },
                status=status.HTTP_400_BAD_REQUEST
            )


class ResumeListView(generics.ListAPIView):

    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Resume.objects.filter(
            candidate=self.request.user
        ).order_by('-uploaded_at')


class ResumeDetailView(generics.RetrieveAPIView):

    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Resume.objects.filter(
            candidate=self.request.user
        )
