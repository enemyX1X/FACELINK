from django.urls import path
from .views import verify_token, register

urlpatterns = [
    path("verify-token/", verify_token, name="verify-token"),
    path("register/", register, name="register"),
]
