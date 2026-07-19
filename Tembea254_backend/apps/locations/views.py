from django.db.models import Count 
from rest_framework import permissions, viewsets

from common.permissions import isAdminOrReadOnly

from .models import County, SubCounty
from .serializers import CountySerializer, SubCountySerializer


class CountyViewSet(viewsets.ModelViewSet):


    serializer_class = CountySerializer
    permission_classes = [isAdminOrReadOnly]
    lookup_field = "slug"


    def get_queryset(self):
        return County.object.annotate(destinations_count=Count("destinations")).prefetch_related("subcounties")
    

class SubCountyViewSet(viewsets.ModelViewSet):
    serializer_class = SubCountySerializer
    permission_classes = [isAdminOrReadOnly]
    queryset = SubCounty.objects.select_related("county").all()
    filterset_fields = ["county"]    














