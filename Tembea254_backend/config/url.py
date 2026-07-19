
# root url configuration

from django.conf import settings
from django.conf.urls.static import static 
from django.contrib import admin
from django.urls import include, path 
from drf_yasg import openapi
from drf_yasg.views import get_schema_view 
from rest_framework import permissions
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView



admin.site.site_header = "Tembes254 Administration"
admin.site.site_title = "Tembea254 Admin"
admin.site.index_title = "Manage destination, submission & the community",


schema_view = get_schema_view(
    openapi.Info(
        title="Kenya Hidden Gems API",
        default_version="v1",
        description="API for discovering and sharing Kenya's hidden outdoor destinations",
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)


api_v1_patterns = [
    path("auth/", include("app.accounts.urls")),
    path("locations/", include("app.locations.urls")),
    path("", include("app.destinations.urls")),
    path("", include("app.media_gallery.urls")),
    path("", include("app.reviews.urls")),
    path("favorites/", include("app.favorites.urls")),
    path("moderation/", include("app.moderation.urls")),
    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/", TokenRefreshView.as_view(), name="token_refresh"),
]

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", include(api_v1_patterns)),
    path("api/docs/", schema_view.with_ui("swagger", cache_timeout=0), name="api-docs"),
]



if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, Document_root=settings.MEDIA_ROOT)













