from rest_framework import serializers
from .models import Mobile, MobileBrand


class MobileBrandSerializer(serializers.ModelSerializer):
    mobile_count = serializers.SerializerMethodField()

    class Meta:
        model = MobileBrand
        fields = ['id', 'name', 'logo', 'mobile_count']

    def get_mobile_count(self, obj):
        return obj.mobiles.count()


class MobileSerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source='brand.name', read_only=True)

    class Meta:
        model = Mobile
        fields = [
            'id', 'name', 'brand', 'brand_name', 'description', 'price',
            'stock_quantity', 'image', 'status',
            'screen_size', 'chip', 'ram', 'storage', 'battery',
            'rear_camera', 'front_camera', 'os', 'color',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Giá không được âm.")
        return value
