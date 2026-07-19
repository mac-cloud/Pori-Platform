from django.urls import path

from .views import MeView, RegisterView, UserPublicProfileView

app_name = "accounts"

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("me/", MeView.as_view(), name="me"),
    path("users/<int:id>/", UserPublicProfileView.as_view(), name="user-public-profile"),
]