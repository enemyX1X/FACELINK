from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PostViewSet, comments_list_create

router = DefaultRouter()
router.register("posts", PostViewSet, basename="post")

urlpatterns = [
    path("", include(router.urls)),
    path("posts/<int:post_pk>/comments/", comments_list_create, name="post-comments"),
]
