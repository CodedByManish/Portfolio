from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Skill(models.Model):
    CATEGORY_CHOICES = (
        ('backend', 'Backend Development'),
        ('frontend', 'Frontend Development'),
        ('ml', 'Machine Learning'),
        ('soft', 'Soft Skills'),
        ('tools', 'Tools & Deployment'),
    )
    
    name = models.CharField(max_length=100)
    percentage = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        blank=True,
        null=True
    )
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    description = models.CharField(max_length=255, blank=True)
    icon_class = models.CharField(max_length=50, blank=True, help_text="FontAwesome or similar icon class")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-percentage', 'name']
        verbose_name_plural = "Skills"
    
    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"


class Project(models.Model):
    CATEGORY_CHOICES = (
        ('django', 'Django Application'),
        ('ml', 'ML Integration'),
        ('fullstack', 'Full-Stack'),
        ('other', 'Other'),
    )
    
    STATUS_CHOICES = (
        ('completed', 'Completed'),
        ('ongoing', 'Ongoing'),
        ('planned', 'Planned'),
    )
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    short_description = models.CharField(max_length=300)
    description = models.TextField()
    full_details = models.TextField(blank=True, help_text="Detailed project information, can include markdown")
    tech_stack = models.CharField(max_length=500, help_text="Comma-separated technologies")
    
    # Links and media
    repository_link = models.URLField(blank=True, null=True)
    live_link = models.URLField(blank=True, null=True)
    demo_video = models.URLField(blank=True, null=True)
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    
    # Categorization
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='completed')
    
    # Highlights
    highlights = models.TextField(help_text="Key features, comma-separated")
    
    # ML specific
    has_ml = models.BooleanField(default=False)
    ml_model_type = models.CharField(max_length=200, blank=True, help_text="e.g., Classification, Regression")
    
    # Metadata
    featured = models.BooleanField(default=False)
    order = models.PositiveSmallIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-featured', '-order', '-created_at']
        verbose_name_plural = "Projects"
    
    def __str__(self):
        return self.title
    
    def get_highlights_list(self):
        return [h.strip() for h in self.highlights.split(',')]
    
    def get_tech_list(self):
        return [t.strip() for t in self.tech_stack.split(',')]


class Education(models.Model):
    degree = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)
    field_of_study = models.CharField(max_length=200, blank=True)
    start_year = models.PositiveSmallIntegerField()
    end_year = models.PositiveSmallIntegerField(blank=True, null=True)
    gpa = models.CharField(max_length=10, blank=True)
    description = models.TextField()
    is_current = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-end_year', '-start_year']
        verbose_name_plural = "Education"
    
    def __str__(self):
        return f"{self.degree} - {self.institution}"


class Certification(models.Model):
    name = models.CharField(max_length=200)
    issued_by = models.CharField(max_length=200)
    date_issued = models.DateField()
    hours = models.PositiveSmallIntegerField(blank=True, null=True)
    description = models.TextField(blank=True)
    credential_link = models.URLField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-date_issued']
        verbose_name_plural = "Certifications"
    
    def __str__(self):
        return f"{self.name} - {self.issued_by}"


class Experience(models.Model):
    EMPLOYMENT_TYPE = (
        ('fulltime', 'Full-Time'),
        ('parttime', 'Part-Time'),
        ('freelance', 'Freelance'),
        ('internship', 'Internship'),
        ('volunteer', 'Volunteer'),
    )
    
    title = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    employment_type = models.CharField(max_length=20, choices=EMPLOYMENT_TYPE)
    description = models.TextField()
    highlights = models.TextField(help_text="Key responsibilities, comma-separated")
    
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    is_current = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-end_date', '-start_date']
        verbose_name_plural = "Experience"
    
    def __str__(self):
        return f"{self.title} at {self.company}"
    
    def get_highlights_list(self):
        return [h.strip() for h in self.highlights.split(',')]


class SiteSettings(models.Model):
    """Global site settings"""
    about_me = models.TextField()
    bio_short = models.CharField(max_length=300)
    profile_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=200)
    
    # Social links
    github = models.URLField(blank=True)
    linkedin = models.URLField(blank=True)
    twitter = models.URLField(blank=True)
    
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name_plural = "Site Settings"
    
    def __str__(self):
        return "Portfolio Settings"