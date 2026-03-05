from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Skill, Project, Education, Certification, Experience, SiteSettings
from .serializers import (
    SkillSerializer, ProjectSerializer, EducationSerializer,
    CertificationSerializer, ExperienceSerializer, SiteSettingsSerializer
)

class SkillViewSet(viewsets.ModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['category']
    ordering_fields = ['percentage', 'name']
    ordering = ['-percentage']


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.filter(featured=True) | Project.objects.all()
    serializer_class = ProjectSerializer
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['category', 'status', 'has_ml']
    search_fields = ['title', 'description', 'tech_stack']
    ordering_fields = ['created_at', 'featured']
    ordering = ['-featured', '-created_at']
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_projects = Project.objects.filter(featured=True)
        serializer = self.get_serializer(featured_projects, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def ml_projects(self, request):
        ml_projects = Project.objects.filter(has_ml=True)
        serializer = self.get_serializer(ml_projects, many=True)
        return Response(serializer.data)


class EducationViewSet(viewsets.ModelViewSet):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer
    ordering_fields = ['end_year', 'start_year']
    ordering = ['-end_year']


class CertificationViewSet(viewsets.ModelViewSet):
    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
    ordering_fields = ['date_issued']
    ordering = ['-date_issued']


class ExperienceViewSet(viewsets.ModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['employment_type', 'is_current']
    ordering_fields = ['start_date', 'end_date']
    ordering = ['-end_date', '-start_date']


class SiteSettingsView(viewsets.ModelViewSet):
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer
    
    @action(detail=False, methods=['get'])
    def current(self, request):
        """Get current site settings (usually only one record)"""
        settings = SiteSettings.objects.first()
        if settings:
            serializer = self.get_serializer(settings)
            return Response(serializer.data)
        return Response({"error": "Settings not found"}, status=status.HTTP_404_NOT_FOUND)