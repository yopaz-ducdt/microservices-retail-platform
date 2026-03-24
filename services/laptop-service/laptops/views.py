from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from .models import Laptop, LaptopBrand
from .serializers import LaptopSerializer, LaptopBrandSerializer


class LaptopBrandViewSet(viewsets.ModelViewSet):
    queryset = LaptopBrand.objects.all()
    serializer_class = LaptopBrandSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated()]


class LaptopViewSet(viewsets.ModelViewSet):
    queryset = Laptop.objects.select_related('brand').all()
    serializer_class = LaptopSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['brand', 'status']
    search_fields = ['name', 'description', 'cpu', 'ram', 'brand__name']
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
        return Response({'message': f'Đã xóa laptop "{name}".'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def stats(self, request):
        return Response({
            'total': Laptop.objects.count(),
            'active': Laptop.objects.filter(status='active').count(),
            'out_of_stock': Laptop.objects.filter(status='out_of_stock').count(),
            'inactive': Laptop.objects.filter(status='inactive').count(),
        })
