from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MobileViewSet, MobileBrandViewSet

router = DefaultRouter()
router.register(r'mobiles', MobileViewSet, basename='mobile')
router.register(r'brands', MobileBrandViewSet, basename='mobile-brand')

urlpatterns = [
    path('', include(router.urls)),
]
