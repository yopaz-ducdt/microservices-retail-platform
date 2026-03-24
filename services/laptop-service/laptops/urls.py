from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LaptopViewSet, LaptopBrandViewSet

router = DefaultRouter()
router.register(r'laptops', LaptopViewSet, basename='laptop')
router.register(r'brands', LaptopBrandViewSet, basename='laptop-brand')

urlpatterns = [
    path('', include(router.urls)),
]
