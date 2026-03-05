from django.test import TestCase
from .models import Skill, Project, Education

class SkillTestCase(TestCase):
    def setUp(self):
        Skill.objects.create(
            name="Django",
            percentage=80,
            category="backend"
        )

    def test_skill_creation(self):
        skill = Skill.objects.get(name="Django")
        self.assertEqual(skill.percentage, 80)


class ProjectTestCase(TestCase):
    def setUp(self):
        Project.objects.create(
            title="Test Project",
            slug="test-project",
            short_description="A test project",
            description="Full description",
            tech_stack="Django, PostgreSQL",
            highlights="Feature 1, Feature 2"
        )

    def test_project_creation(self):
        project = Project.objects.get(slug="test-project")
        self.assertEqual(project.title, "Test Project")