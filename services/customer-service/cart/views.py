import requests
from django.conf import settings
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemAddSerializer


class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cart, _ = Cart.objects.get_or_create(customer=request.user)
        return Response(CartSerializer(cart).data)

    def delete(self, request):
        cart, _ = Cart.objects.get_or_create(customer=request.user)
        cart.items.all().delete()
        return Response({'message': 'Đã xóa toàn bộ giỏ hàng.'})


class CartItemView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        cart, _ = Cart.objects.get_or_create(customer=request.user)
        serializer = CartItemAddSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product_id=data['product_id'],
            product_type=data['product_type'],
            defaults={
                'product_name': data['product_name'],
                'product_price': data['product_price'],
                'quantity': data['quantity'],
            }
        )
        if not created:
            item.quantity += data['quantity']
            item.save()

        return Response(CartSerializer(cart).data, status=status.HTTP_201_CREATED)

    def put(self, request, item_id):
        cart, _ = Cart.objects.get_or_create(customer=request.user)
        try:
            item = cart.items.get(id=item_id)
        except CartItem.DoesNotExist:
            return Response({'error': 'Sản phẩm không tồn tại trong giỏ hàng.'}, status=404)

        quantity = request.data.get('quantity', 1)
        if int(quantity) < 1:
            item.delete()
            return Response({'message': 'Đã xóa sản phẩm khỏi giỏ hàng.'})

        item.quantity = int(quantity)
        item.save()
        return Response(CartSerializer(cart).data)

    def delete(self, request, item_id):
        cart, _ = Cart.objects.get_or_create(customer=request.user)
        try:
            item = cart.items.get(id=item_id)
            item.delete()
            return Response({'message': 'Đã xóa sản phẩm.'})
        except CartItem.DoesNotExist:
            return Response({'error': 'Không tìm thấy sản phẩm.'}, status=404)


class SearchView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        keyword = request.query_params.get('q', '')
        results = {'laptops': [], 'mobiles': [], 'keyword': keyword}

        if not keyword:
            return Response({'error': 'Vui lòng nhập từ khóa tìm kiếm.'}, status=400)

        try:
            laptop_res = requests.get(
                f"{settings.LAPTOP_SERVICE_URL}/api/laptop/laptops/",
                params={'search': keyword}, timeout=5
            )
            if laptop_res.status_code == 200:
                results['laptops'] = laptop_res.json().get('results', laptop_res.json())
        except Exception:
            results['laptops_error'] = 'Không thể kết nối laptop service.'

        try:
            mobile_res = requests.get(
                f"{settings.MOBILE_SERVICE_URL}/api/mobile/mobiles/",
                params={'search': keyword}, timeout=5
            )
            if mobile_res.status_code == 200:
                results['mobiles'] = mobile_res.json().get('results', mobile_res.json())
        except Exception:
            results['mobiles_error'] = 'Không thể kết nối mobile service.'

        return Response(results)
