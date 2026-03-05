import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portfolio_site.settings')
django.setup()

from main.models import Skill, Project, Education, SiteSettings

def seed_data():
    print("Deleting old data...")
    Skill.objects.all().delete()
    Project.objects.all().delete()
    Education.objects.all().delete()
    SiteSettings.objects.all().delete()

    print("Creating Site Settings...")
    SiteSettings.objects.create(
        about_me="I am a Full-Stack Developer passionate about Django and React.",
        bio_short="Building scalable web apps and ML models.",
        email="manish@example.com",
        location="Nepal",
        github="https://github.com",
        linkedin="https://linkedin.com"
    )

    print("Creating Skills...")
    skills = [
        ('Python', 90, 'backend'),
        ('Django', 85, 'backend'),
        ('React', 80, 'frontend'),
        ('PostgreSQL', 75, 'tools'),
    ]
    for name, pc, cat in skills:
        Skill.objects.create(name=name, percentage=pc, category=cat)

    print("Creating a Sample Project...")
    Project.objects.create(
        title="AI Portfolio Pro",
        slug="ai-portfolio-pro",
        short_description="A professional portfolio built with Django and React.",
        description="Detailed description of the project goes here.",
        tech_stack="Django, React, Tailwind",
        category="fullstack",
        featured=True,
        highlights="Automated deployments, REST API integration"
    )

    print("Creating Education...")
    # FIXED: Using 'degree' and 'institution' instead of 'title'
    Education.objects.create(
        degree="Bachelor in Computer Application (BCA)",
        institution="Tribhuvan University",
        field_of_study="Computer Science",
        start_year=2021,
        end_year=2025,
        description="Studying computer science fundamentals including programming, databases, and web development."
    )

    print("Successfully seeded database!")

if __name__ == '__main__':
    seed_data()