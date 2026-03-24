from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/customer/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/customer/auth/', include('auth_app.urls')),
    path('api/customer/', include('cart.urls')),
]
