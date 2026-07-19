from rest_framework.routers import DefaultRouter

from .views import (
    ActivityViewSet,
    AmenityViewSet,
    CategoryViewSet,
    DestinationViewSet,
    PackingItemViewSet,
    TransportModeViewSet,
)

router = DefaultRouter()
router.register("destinations", DestinationViewSet, basename="destination")
router.register("categories", CategoryViewSet, basename="category")
router.register("activities", ActivityViewSet, basename="activity")
router.register("amenities", AmenityViewSet, basename="amenity")
router.register("transport-modes", TransportModeViewSet, basename="transport-mode")
router.register("packing-items", PackingItemViewSet, basename="packing-item")

urlpatterns = router.urls