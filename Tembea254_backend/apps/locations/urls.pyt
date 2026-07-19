from rest_framework.routers import DefaultRouter
from .views import CountyViewSet, SubCountyViewSet


router = DefaultRouter()
router.register("counties", CountyViewSet, basename="county")
router.register("subcountied", SubCountyViewSet, basename="subcounty")

ulrpatterns = router.urls









