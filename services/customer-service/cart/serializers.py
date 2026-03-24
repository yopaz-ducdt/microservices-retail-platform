from rest_framework import serializers
from .models import Cart, CartItem


class CartItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = CartItem
        fields = ['id', 'product_id', 'product_type', 'product_name',
                  'product_price', 'quantity', 'subtotal', 'added_at']


class CartItemAddSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = ['product_id', 'product_type', 'product_name', 'product_price', 'quantity']

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Số lượng phải >= 1.")
        return value


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total_price = serializers.ReadOnlyField()
    total_items = serializers.ReadOnlyField()
    customer_name = serializers.CharField(source='customer.full_name', read_only=True)

    class Meta:
        model = Cart
        fields = ['id', 'customer_name', 'items', 'total_price', 'total_items', 'updated_at']
