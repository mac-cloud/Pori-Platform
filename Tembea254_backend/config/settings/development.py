from .base import  *


DEBUG = True
ALLOWED_HOSTS = ["*"]


EMAIL_BACKEND = "django.core.mail.backend.console.EmailBackend"