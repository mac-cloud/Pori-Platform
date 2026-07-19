from rest_framework import permissions, viewsets


from .models import Favorite
from .serializers import FavoritesSerializer


class FavoriteViewSet(viewsets.ModelViewSet):
    

    serializer_class = FavoritesSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_fields = ["list_type", "destination"]


    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user).select_related("destination")