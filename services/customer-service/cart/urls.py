from django.urls import path
from .views import CartView, CartItemView, SearchView

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/items/', CartItemView.as_view(), name='cart-add-item'),
    path('cart/items/<int:item_id>/', CartItemView.as_view(), name='cart-item-detail'),
    path('search/', SearchView.as_view(), name='search'),
]
