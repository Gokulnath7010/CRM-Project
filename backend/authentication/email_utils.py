from django.core.mail import send_mail

from django.conf import settings


def send_welcome_email(user_email, username):

    subject = 'Welcome to ZENJADE CRM'

    message = f'''
Hello {username},

Welcome to ZENJADE CRM Platform.

Your account has been created successfully.

Thank you.
'''

    send_mail(
        subject,
        message,
        settings.EMAIL_HOST_USER,
        [user_email],
        fail_silently=False,
    )