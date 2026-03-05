from rest_framework import serializers
from .models import Skill, Project, Education, Certification, Experience, SiteSettings

class SkillSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = Skill
        fields = ['id', 'name', 'percentage', 'category', 'category_display', 'description', 'icon_class']


class ProjectSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    highlights_list = serializers.SerializerMethodField()
    tech_list = serializers.SerializerMethodField()
    
    class Meta:
        model = Project
        fields = [
            'id', 'title', 'slug', 'short_description', 'description', 'full_details',
            'tech_stack', 'tech_list', 'repository_link', 'live_link', 'demo_video',
            'image', 'category', 'category_display', 'status', 'status_display',
            'highlights', 'highlights_list', 'has_ml', 'ml_model_type',
            'featured', 'created_at'
        ]
    
    def get_highlights_list(self, obj):
        return obj.get_highlights_list()
    
    def get_tech_list(self, obj):
        return obj.get_tech_list()


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ['id', 'degree', 'institution', 'field_of_study', 'start_year', 'end_year', 'gpa', 'description', 'is_current']


class CertificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certification
        fields = ['id', 'name', 'issued_by', 'date_issued', 'hours', 'description', 'credential_link']


class ExperienceSerializer(serializers.ModelSerializer):
    employment_type_display = serializers.CharField(source='get_employment_type_display', read_only=True)
    highlights_list = serializers.SerializerMethodField()
    
    class Meta:
        model = Experience
        fields = [
            'id', 'title', 'company', 'employment_type', 'employment_type_display',
            'description', 'highlights', 'highlights_list', 'start_date', 'end_date', 'is_current'
        ]
    
    def get_highlights_list(self, obj):
        return obj.get_highlights_list()


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = ['about_me', 'bio_short', 'profile_image', 'email', 'phone', 'location', 'github', 'linkedin', 'twitter']