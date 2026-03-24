from rest_framework import serializers
from .models import Item, Category


class CategorySerializer(serializers.ModelSerializer):
    item_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'item_count', 'created_at']

    def get_item_count(self, obj):
        return obj.items.count()


class ItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Item
        fields = [
            'id', 'name', 'description', 'price', 'stock_quantity',
            'category', 'category_name', 'image', 'status',
            'service_type', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class ItemCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = [
            'name', 'description', 'price', 'stock_quantity',
            'category', 'image', 'status', 'service_type'
        ]

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Giá không được âm.")
        return value

    def validate_stock_quantity(self, value):
        if value < 0:
            raise serializers.ValidationError("Số lượng không được âm.")
        return value
