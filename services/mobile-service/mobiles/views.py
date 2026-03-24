from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from .models import Mobile, MobileBrand
from .serializers import MobileSerializer, MobileBrandSerializer


class MobileBrandViewSet(viewsets.ModelViewSet):
    queryset = MobileBrand.objects.all()
    serializer_class = MobileBrandSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated()]


class MobileViewSet(viewsets.ModelViewSet):
    queryset = Mobile.objects.select_related('brand').all()
    serializer_class = MobileSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['brand', 'status']
    search_fields = ['name', 'description', 'chip', 'brand__name', 'os']
    ordering_fields = ['name', 'price', 'created_at']
    ordering = ['-created_at']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated()]

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        name = instance.name
        instance.delete()
        return Response({'message': f'Đã xóa điện thoại "{name}".'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def stats(self, request):
        return Response({
            'total': Mobile.objects.count(),
            'active': Mobile.objects.filter(status='active').count(),
            'out_of_stock': Mobile.objects.filter(status='out_of_stock').count(),
            'inactive': Mobile.objects.filter(status='inactive').count(),
        })
