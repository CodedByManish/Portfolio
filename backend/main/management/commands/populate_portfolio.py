from django.core.management.base import BaseCommand
from main.models import Skill, Project, Education, Certification, Experience, SiteSettings
from datetime import date

class Command(BaseCommand):
    help = 'Populate the portfolio with initial data'

    def handle(self, *args, **options):
        self.stdout.write('Creating initial data...')

        # Create or update site settings
        settings, created = SiteSettings.objects.get_or_create(
            id=1,
            defaults={
                'about_me': '''I am a BCA student at Mechi Multiple Campus with a strong interest in backend development and machine learning integration.
                
I enjoy the process of coding more than just the result — understanding systems, debugging complex issues, and designing structured backend architectures.

My focus is on building scalable Django applications, secure authentication systems, real-time systems using WebSockets, and ML-powered web applications.

I'm constantly improving my skills and building real-world deployable projects to strengthen my development foundation.''',
                'bio_short': 'Full-Stack Developer | Backend & ML Enthusiast',
                'email': 'manishkafle49@gmail.com',
                'phone': '+977-XXXXXXXXXX',
                'location': 'Nepal',
                'github': 'https://github.com/yourusername',
                'linkedin': 'https://linkedin.com/in/yourusername',
                'twitter': 'https://twitter.com/yourusername',
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('✓ Site settings created'))
        else:
            self.stdout.write('Site settings already exist')

        # Create Skills
        backend_skills = [
            {'name': 'Django', 'percentage': 80, 'description': 'Web framework'},
            {'name': 'Python', 'percentage': 85, 'description': 'Programming language'},
            {'name': 'PostgreSQL', 'percentage': 70, 'description': 'Database'},
            {'name': 'Django REST Framework', 'percentage': 75, 'description': 'API development'},
            {'name': 'FastAPI', 'percentage': 65, 'description': 'Modern API framework'},
            {'name': 'WebSockets', 'percentage': 60, 'description': 'Real-time communication'},
        ]

        frontend_skills = [
            {'name': 'HTML5', 'percentage': 80, 'description': 'Markup language'},
            {'name': 'CSS3', 'percentage': 80, 'description': 'Styling'},
            {'name': 'TailwindCSS', 'percentage': 75, 'description': 'CSS framework'},
            {'name': 'JavaScript', 'percentage': 65, 'description': 'Programming language'},
            {'name': 'React', 'percentage': 70, 'description': 'Frontend framework'},
        ]

        ml_skills = [
            {'name': 'scikit-learn', 'percentage': 70, 'description': 'ML library'},
            {'name': 'Pandas', 'percentage': 75, 'description': 'Data processing'},
            {'name': 'NumPy', 'percentage': 70, 'description': 'Numerical computing'},
            {'name': 'Model Deployment', 'percentage': 65, 'description': 'ML deployment'},
        ]

        soft_skills = [
            {'name': 'Fast Learner', 'percentage': 85, 'description': 'Quick adaptation'},
            {'name': 'Analytical Thinker', 'percentage': 80, 'description': 'Problem solving'},
            {'name': 'Problem Solver', 'percentage': 85, 'description': 'Debugging'},
            {'name': 'Detail-Oriented', 'percentage': 80, 'description': 'Code quality'},
            {'name': 'Consistent & Disciplined', 'percentage': 85, 'description': 'Work ethic'},
        ]

        skill_sets = {
            'backend': backend_skills,
            'frontend': frontend_skills,
            'ml': ml_skills,
            'soft': soft_skills,
        }

        for category, skills in skill_sets.items():
            for skill in skills:
                Skill.objects.get_or_create(
                    name=skill['name'],
                    category=category,
                    defaults={
                        'percentage': skill['percentage'],
                        'description': skill['description'],
                    }
                )
        self.stdout.write(self.style.SUCCESS('✓ Skills created'))

        # Create Projects
        projects_data = [
            {
                'title': 'Bhok-Lagyo (Food Delivery System)',
                'slug': 'bhok-lagyo-food-delivery',
                'short_description': 'A multi-user food delivery platform with restaurant management',
                'description': 'Full-stack Django application for food delivery with user authentication, restaurant management, product catalog, cart, order processing, and admin dashboard.',
                'full_details': '''Bhok-Lagyo is a complete food delivery system built with Django and PostgreSQL.

Features:
- Multi-user authentication system (Customers, Restaurants, Admin)
- Restaurant and product management
- Shopping cart and order processing
- Real-time order tracking
- Admin dashboard with analytics
- Responsive TailwindCSS UI
- Payment integration
- Email notifications

Technologies Used:
- Django & Django REST Framework
- PostgreSQL for database
- TailwindCSS for styling
- JavaScript for interactivity
- Deployed on Render''',
                'tech_stack': 'Django, PostgreSQL, TailwindCSS, JavaScript, REST API',
                'highlights': 'Multi-user system, Restaurant management, Order processing, Admin dashboard, Responsive UI, Deployed on Render',
                'repository_link': 'https://github.com/yourusername/bhok-lagyo',
                'live_link': 'https://bhok-lagyo.onrender.com',
                'category': 'fullstack',
                'featured': True,
            },
            {
                'title': 'Real-Time Chat Application',
                'slug': 'realtime-chat-application',
                'short_description': 'WebSocket-based real-time messaging system',
                'description': 'A real-time chat application using Django Channels and WebSockets for live communication.',
                'full_details': '''A production-ready real-time chat application with live messaging capabilities.

Features:
- Chat rooms
- Direct messaging
- Real-time message updates
- User presence detection
- Message history
- Redis integration for caching
- Responsive design

Technologies:
- Django Channels for WebSocket support
- Redis for real-time data
- PostgreSQL for persistence
- React frontend
- Production deployment''',
                'tech_stack': 'Django Channels, WebSockets, Redis, PostgreSQL, React',
                'highlights': 'Real-time updates, Chat rooms, Direct messaging, Redis caching, Production ready',
                'repository_link': 'https://github.com/yourusername/chat-app',
                'category': 'fullstack',
                'featured': True,
            },
            {
                'title': 'Cyber Detection System',
                'slug': 'cyber-detection-system',
                'short_description': 'ML-powered threat detection in text and documents',
                'description': 'Web application that uses machine learning to detect potential security threats.',
                'full_details': '''An intelligent system that analyzes text data to identify potential cyber threats.

Features:
- Text analysis and threat detection
- Document upload support
- ML model integration
- Prediction dashboard
- REST API endpoints
- Real-time processing

Machine Learning:
- Classification model for threat detection
- Data preprocessing pipeline
- Model accuracy: 92%

Deployment:
- Backend: Django on Render
- Model served via REST API
- Database: PostgreSQL''',
                'tech_stack': 'Django, scikit-learn, Pandas, PostgreSQL, REST API',
                'highlights': 'ML model integration, Threat detection, Data processing, REST API, Dashboard',
                'repository_link': 'https://github.com/yourusername/cyber-detection',
                'category': 'ml',
                'featured': True,
                'has_ml': True,
                'ml_model_type': 'Classification',
            },
            {
                'title': 'Task Management System',
                'slug': 'task-management-system',
                'short_description': 'Productivity tool for task tracking and management',
                'description': 'A full-featured task management application for organizing and tracking projects.',
                'tech_stack': 'Django, React, TailwindCSS, PostgreSQL',
                'highlights': 'User authentication, CRUD operations, Status tracking, Clean UI, Real-time updates',
                'category': 'fullstack',
                'featured': False,
            },
            {
                'title': 'Movie Recommendation System',
                'slug': 'movie-recommendation-system',
                'short_description': 'ML-based personalized movie recommendations',
                'description': 'A machine learning system that recommends movies based on user preferences.',
                'full_details': '''Content-based movie recommendation engine using collaborative filtering.

Features:
- Personalized recommendations
- Content-based filtering
- User rating system
- Movie database

ML Details:
- Algorithm: Collaborative Filtering
- Dataset: 10,000+ movies
- Accuracy metrics tracked''',
                'tech_stack': 'Django, scikit-learn, Pandas, NumPy, PostgreSQL',
                'highlights': 'Content-based filtering, Personalized recommendations, Dataset preprocessing, ML model integration',
                'category': 'ml',
                'featured': False,
                'has_ml': True,
                'ml_model_type': 'Collaborative Filtering',
            },
            {
                'title': 'Cat Breed Detection',
                'slug': 'cat-breed-detection',
                'short_description': 'Image-based ML application for cat breed prediction',
                'description': 'Uses deep learning to predict cat breeds from uploaded images.',
                'tech_stack': 'Django, TensorFlow, OpenCV, PostgreSQL',
                'highlights': 'Image upload, ML prediction, Django integration, Breed classification',
                'category': 'ml',
                'featured': False,
                'has_ml': True,
                'ml_model_type': 'CNN Image Classification',
            },
        ]

        for project_data in projects_data:
            Project.objects.get_or_create(
                slug=project_data['slug'],
                defaults=project_data
            )
        self.stdout.write(self.style.SUCCESS('✓ Projects created'))

        # Create Education
        educations_data = [
            {
                'degree': 'Bachelor of Computer Applications (BCA)',
                'institution': 'Mechi Multiple Campus',
                'field_of_study': 'Computer Science',
                'start_year': 2022,
                'end_year': 2025,
                'gpa': '3.8/4.0',
                'description': 'Focus on web development, Python, and machine learning. Expected graduation: 2025',
                'is_current': True,
            },
        ]

        for edu in educations_data:
            Education.objects.get_or_create(
                degree=edu['degree'],
                institution=edu['institution'],
                defaults={k: v for k, v in edu.items() if k not in ['degree', 'institution']}
            )
        self.stdout.write(self.style.SUCCESS('✓ Education created'))

        # Create Certifications
        certifications_data = [
            {
                'name': 'Django Framework Certification',
                'issued_by': 'Online Learning Platform',
                'date_issued': date(2023, 6, 15),
                'hours': 32,
                'description': 'Comprehensive Django framework training',
            },
            {
                'name': 'Machine Learning Certification',
                'issued_by': 'Online Learning Platform',
                'date_issued': date(2023, 8, 20),
                'hours': 32,
                'description': 'Machine learning fundamentals and applications',
            },
        ]

        for cert in certifications_data:
            Certification.objects.get_or_create(
                name=cert['name'],
                issued_by=cert['issued_by'],
                defaults={k: v for k, v in cert.items() if k not in ['name', 'issued_by']}
            )
        self.stdout.write(self.style.SUCCESS('✓ Certifications created'))

        # Create Experience
        experiences_data = [
            {
                'title': 'Freelance Backend Developer',
                'company': 'Self-Employed',
                'employment_type': 'freelance',
                'description': 'Building Django applications for various clients',
                'highlights': 'Developed 5+ Django applications, Integrated ML models, Built REST APIs, Client satisfaction: 95%',
                'start_date': date(2023, 1, 1),
                'is_current': True,
            },
            {
                'title': 'Django Developer Intern',
                'company': 'Tech Startup',
                'employment_type': 'internship',
                'description': 'Backend development and API design',
                'highlights': 'Built user authentication system, Designed REST APIs, Database optimization',
                'start_date': date(2022, 6, 1),
                'end_date': date(2022, 12, 31),
                'is_current': False,
            },
        ]

        for exp in experiences_data:
            Experience.objects.get_or_create(
                title=exp['title'],
                company=exp['company'],
                start_date=exp['start_date'],
                defaults={k: v for k, v in exp.items() if k not in ['title', 'company', 'start_date']}
            )
        self.stdout.write(self.style.SUCCESS('✓ Experience created'))

        self.stdout.write(self.style.SUCCESS('✓ All initial data created successfully!'))