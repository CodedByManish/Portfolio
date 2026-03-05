from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import ContactMessage
from main.utils import send_contact_notification_email, send_confirmation_email

@receiver(post_save, sender=ContactMessage)
def send_emails_on_contact_submit(sender, instance, created, **kwargs):
    """Send emails when a new contact message is created"""
    if created:
        send_contact_notification_email(instance)
        send_confirmation_email(instance)