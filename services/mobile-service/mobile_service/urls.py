from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/mobile/token/', TokenObtainPairView.as_view()),
    path('api/mobile/token/refresh/', TokenRefreshView.as_view()),
    path('api/mobile/', include('mobiles.urls')),
]
