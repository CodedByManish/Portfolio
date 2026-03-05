from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string
from .models import ContactMessage
from .serializers import ContactMessageSerializer

class ContactMessageView(APIView):
    def post(self, request):
        """Handle contact form submission"""
        serializer = ContactMessageSerializer(data=request.data)
        
        if serializer.is_valid():
            contact_message = serializer.save()
            
            # Send email notification
            try:
                subject = f"New Contact Form Submission: {contact_message.subject or 'No Subject'}"
                message = f"""
                New message from your portfolio contact form:
                
                Name: {contact_message.name}
                Email: {contact_message.email}
                Subject: {contact_message.subject or 'No Subject'}
                
                Message:
                {contact_message.message}
                
                ---
                Submitted at: {contact_message.submitted_at}
                """
                
                send_mail(
                    subject=subject,
                    message=message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.DEFAULT_TO_EMAIL],
                    fail_silently=True,
                )
                
                # Optionally send confirmation email to the sender
                confirm_message = f"""
                Thank you for reaching out, {contact_message.name}!
                
                I've received your message and will get back to you as soon as possible.
                
                Best regards,
                Manish Kafle
                """
                
                send_mail(
                    subject="Thank you for contacting me",
                    message=confirm_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[contact_message.email],
                    fail_silently=True,
                )
            except Exception as e:
                print(f"Error sending email: {e}")
            
            return Response(
                {"success": True, "message": "Thank you! Your message has been sent."},
                status=status.HTTP_201_CREATED
            )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)