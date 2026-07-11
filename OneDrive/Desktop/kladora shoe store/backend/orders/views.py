from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status, generics
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem, Order, OrderItem
from .serializers import CartSerializer, OrderSerializer
from products.models import Product, ProductSize
from accounts.utils import log_action
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count
from django.utils import timezone
from datetime import timedelta

class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get_cart(self, user):
        cart, _ = Cart.objects.get_or_create(user=user)
        return cart

    def get(self, request):
        cart = self.get_cart(request.user)
        return Response(CartSerializer(cart).data)


class CartAddItemView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        product = get_object_or_404(Product, id=request.data.get('product_id'))
        size = get_object_or_404(ProductSize, id=request.data.get('size_id'))
        quantity = int(request.data.get('quantity', 1))

        item, created = CartItem.objects.get_or_create(cart=cart, product=product, size=size,
                                                          defaults={'quantity': quantity})
        if not created:
            item.quantity += quantity
            item.save()

        return Response(CartSerializer(cart).data, status=status.HTTP_201_CREATED)


class CartItemDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        item = get_object_or_404(CartItem, id=pk, cart__user=request.user)
        quantity = request.data.get('quantity')
        if quantity is not None:
            item.quantity = int(quantity)
            item.save()
        return Response(CartSerializer(item.cart).data)

    def delete(self, request, pk):
        item = get_object_or_404(CartItem, id=pk, cart__user=request.user)
        cart = item.cart
        item.delete()
        return Response(CartSerializer(cart).data)


class OrderCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        cart = get_object_or_404(Cart, user=request.user)
        if not cart.items.exists():
            return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

        order = Order.objects.create(
            customer=request.user,
            total_amount=cart.total_price,
            shipping_address=request.data.get('shipping_address', ''),
            payment_method=request.data.get('payment_method', 'mpesa'),
        )
        for item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=item.product,
                size=item.size.size,
                quantity=item.quantity,
                price_at_purchase=item.product.discount_price or item.product.price,
            )
        cart.items.all().delete()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class MyOrdersView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user)


class AllOrdersView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    queryset = Order.objects.all()

    from accounts.utils import log_action
from rest_framework.permissions import IsAuthenticated


class OrderStatusUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        if request.user.role != 'founder_admin':
            return Response({'error': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)

        order = get_object_or_404(Order, id=pk)
        old_status = order.status
        new_status = request.data.get('status')
        order.status = new_status
        order.save()

        log_action(request.user, 'updated_order_status', 'Order', order.id,
                   {'old_status': old_status, 'new_status': new_status})

        return Response(OrderSerializer(order).data)

class SalesAnalyticsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'founder_admin':
            return Response({'error': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)

        thirty_days_ago = timezone.now() - timedelta(days=30)
        recent_orders = Order.objects.filter(created_at__gte=thirty_days_ago, status='paid')

        total_revenue = recent_orders.aggregate(total=Sum('total_amount'))['total'] or 0
        total_orders = recent_orders.count()
        all_orders_count = Order.objects.count()

        return Response({
            'total_revenue_30d': total_revenue,
            'total_orders_30d': total_orders,
            'all_time_orders': all_orders_count,
        })        
