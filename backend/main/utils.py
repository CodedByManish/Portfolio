from django.core.mail import send_mail
from django.conf import settings

def send_contact_notification_email(contact_message):
    """Send notification email for new contact message"""
    subject = f"New Contact: {contact_message.subject}"
    
    message = f"""
    New message from your portfolio contact form:
    
    Name: {contact_message.name}
    Email: {contact_message.email}
    Subject: {contact_message.subject}
    
    Message:
    {contact_message.message}
    
    ---
    Submitted at: {contact_message.submitted_at}
    """
    
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.DEFAULT_TO_EMAIL],
            fail_silently=False,
        )
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False


def send_confirmation_email(contact_message):
    """Send confirmation email to the sender"""
    subject = "Thank you for contacting me!"
    
    message = f"""
    Hi {contact_message.name},
    
    Thank you for reaching out! I've received your message and will get back to you as soon as possible.
    
    Subject: {contact_message.subject}
    
    Best regards,
    Manish Kafle
    Full-Stack Developer
    """
    
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[contact_message.email],
            fail_silently=False,
        )
        return True
    except Exception as e:
        print(f"Error sending confirmation email: {e}")
        return False