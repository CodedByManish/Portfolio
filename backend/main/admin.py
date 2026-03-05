from django.contrib import admin
from .models import Skill, Project, Education, Certification, Experience, SiteSettings

@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'percentage')
    list_filter = ('category',)
    search_fields = ('name',)
    ordering = ('-percentage',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'status', 'featured')
    list_filter = ('category', 'status', 'featured', 'has_ml')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    ordering = ('-featured', '-created_at')


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('degree', 'institution', 'start_year', 'end_year', 'is_current')
    list_filter = ('is_current',)
    search_fields = ('degree', 'institution')


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ('name', 'issued_by', 'date_issued', 'hours')
    list_filter = ('date_issued',)
    search_fields = ('name', 'issued_by')


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('title', 'company', 'employment_type', 'is_current')
    list_filter = ('employment_type', 'is_current')
    search_fields = ('title', 'company')


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('email', 'location')