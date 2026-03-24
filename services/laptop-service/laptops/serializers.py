from rest_framework import serializers
from .models import Laptop, LaptopBrand


class LaptopBrandSerializer(serializers.ModelSerializer):
    laptop_count = serializers.SerializerMethodField()

    class Meta:
        model = LaptopBrand
        fields = ['id', 'name', 'logo', 'laptop_count']

    def get_laptop_count(self, obj):
        return obj.laptops.count()


class LaptopSerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source='brand.name', read_only=True)

    class Meta:
        model = Laptop
        fields = [
            'id', 'name', 'brand', 'brand_name', 'description', 'price',
            'stock_quantity', 'image', 'status',
            'cpu', 'ram', 'storage', 'display', 'gpu', 'battery', 'weight', 'os',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Giá không được âm.")
        return value
