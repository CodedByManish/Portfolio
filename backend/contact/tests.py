from django.test import TestCase
from rest_framework.test import APIClient
from .models import ContactMessage

class ContactMessageAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_contact_form_submission(self):
        data = {
            'name': 'Test User',
            'email': 'test@example.com',
            'subject': 'Test Subject',
            'message': 'This is a test message'
        }
        response = self.client.post('/api/contact/', data, format='json')
        self.assertEqual(response.status_code, 201)
        self.assertTrue(ContactMessage.objects.filter(email='test@example.com').exists())