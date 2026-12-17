from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status, generics
from django.shortcuts import get_object_or_404
from django.db.models import Sum
from django.utils import timezone
from datetime import timedelta

from .models import (
    Cart,
    CartItem,
    Order,
    OrderItem,
    Testimonial,
)
from .serializers import (
    CartSerializer,
    OrderSerializer,
    TestimonialSerializer,
)

from products.models import Product, ProductSize, ProductColor
from mtumba.models import MtumbaShoe
from accounts.utils import log_action
from .permissions import IsFounderAdmin


def get_or_create_cart(request):
    """
    Returns the correct cart.
    Logged in users get their own cart.
    Guests get a session cart.
    """
    if request.user and request.user.is_authenticated:
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return cart

    if not request.session.session_key:
        request.session.save()

    cart, _ = Cart.objects.get_or_create(
        session_key=request.session.session_key,
        user=None,
    )
    return cart


class CartView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        cart = get_or_create_cart(request)
        return Response(CartSerializer(cart).data)


class CartAddItemView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        cart = get_or_create_cart(request)

        # ------------------------
        # MTUMBA SHOE
        # ------------------------
        mtumba_shoe_id = request.data.get("mtumba_shoe_id")

        if mtumba_shoe_id:
            shoe = get_object_or_404(
                MtumbaShoe,
                id=mtumba_shoe_id
            )

            if shoe.is_sold:
                return Response(
                    {"error": "This item has already been sold."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            CartItem.objects.get_or_create(
                cart=cart,
                mtumba_shoe=shoe,
                product=None,
                size=None,
                color=None,
                defaults={"quantity": 1},
            )

            return Response(
                CartSerializer(cart).data,
                status=status.HTTP_201_CREATED,
            )

        # ------------------------
        # NORMAL PRODUCT
        # ------------------------
        product = get_object_or_404(
            Product,
            id=request.data.get("product_id")
        )

        size = get_object_or_404(
            ProductSize,
            id=request.data.get("size_id")
        )

        quantity = int(request.data.get("quantity", 1))

        color_id = request.data.get("color_id")
        color = (
            ProductColor.objects.filter(id=color_id).first()
        if color_id else None
        )

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            size=size,
            color=color,
            defaults={
                "quantity": quantity
            },
        )

        if not created:
            item.quantity += quantity
            item.save()

        return Response(
            CartSerializer(cart).data,
            status=status.HTTP_201_CREATED,
        )


class CartItemDetailView(APIView):
    throttle_scope = 'cart_add'
    permission_classes = [AllowAny]
    authentication_classes = []

    def patch(self, request, pk):
        cart = get_or_create_cart(request)

        item = get_object_or_404(
            CartItem,
            id=pk,
            cart=cart,
        )

        quantity = request.data.get("quantity")

        if quantity is not None:
            item.quantity = int(quantity)
            item.save()

        return Response(CartSerializer(cart).data)

    def delete(self, request, pk):
        cart = get_or_create_cart(request)

        item = get_object_or_404(
            CartItem,
            id=pk,
            cart=cart,
        )

        item.delete()

        return Response(CartSerializer(cart).data)


class OrderCreateView(APIView):
    throttle_scope = 'order_create'
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        cart = get_or_create_cart(request)

        idempotency_key = request.data.get("idempotency_key")
        if idempotency_key:
            existing_order = Order.objects.filter(idempotency_key=idempotency_key).first()
            if existing_order:
                return Response(
                   OrderSerializer(existing_order).data,
                   status=status.HTTP_200_OK,
                )

        if not cart.items.exists():
            return Response(
                {"error": "Cart is empty"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        order = Order.objects.create(
            customer=request.user if request.user.is_authenticated else None,
            guest_name=request.data.get("guest_name", ""),
            guest_phone=request.data.get("guest_phone", ""),
            total_amount=cart.total_price,
            shipping_address=request.data.get("shipping_address", ""),
            payment_method=request.data.get("payment_method", "mpesa"),
            idempotency_key=idempotency_key or None,
        )

        for item in cart.items.all():

            # MTUMBA ITEM
            if item.mtumba_shoe:

                OrderItem.objects.create(
                    order=order,
                    product=None,
                    mtumba_shoe=item.mtumba_shoe,
                    size=item.mtumba_shoe.size,
                    color="",
                    quantity=1,
                    price_at_purchase=item.mtumba_shoe.price,
                )

                item.mtumba_shoe.is_sold = True
                item.mtumba_shoe.save()

            # NORMAL PRODUCT
            else:

                OrderItem.objects.create(
                    order=order,
                    product=item.product,
                    size=item.size,
                    color=item.color.name if item.color else "",
                    quantity=item.quantity,
                    price_at_purchase=(
                        item.product.discount_price
                        or item.product.price
                    ),
                )

        # Empty cart
        cart.items.all().delete()

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED,
        )


class MyOrdersView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsFounderAdmin]

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user)


class AllOrdersView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsFounderAdmin]
    queryset = Order.objects.all().order_by("-created_at")


class OrderStatusUpdateView(APIView):
    permission_classes = [IsFounderAdmin]

    def patch(self, request, pk):
        order = get_object_or_404(Order, id=pk)
        old_status = order.status
        new_status = request.data.get("status")

        order.status = new_status
        order.save()

        log_action(
            request.user,
            "updated_order_status",
            "Order",
            order.id,
            {
                "old_status": old_status,
                "new_status": new_status,
            },
        )

        return Response(OrderSerializer(order).data)


class SalesAnalyticsView(APIView):
    permission_classes = [IsFounderAdmin]

    def get(self, request):
        thirty_days_ago = timezone.now() - timedelta(days=30)

        recent_orders = Order.objects.filter(
            created_at__gte=thirty_days_ago,
            status="paid",
        )

        total_revenue = (
            recent_orders.aggregate(total=Sum("total_amount"))["total"]
            or 0
        )

        total_orders = recent_orders.count()
        all_orders_count = Order.objects.count()

        return Response({
            "total_revenue_30d": total_revenue,
            "total_orders_30d": total_orders,
            "all_time_orders": all_orders_count,
        })


class TestimonialCreateView(generics.CreateAPIView):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]
    authentication_classes = []


class TestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def get_queryset(self):
        return Testimonial.objects.filter(
            approved=True
        ).order_by("-created_at")


class TestimonialAdminListView(generics.ListAPIView):
    queryset = Testimonial.objects.all().order_by("-created_at")
    serializer_class = TestimonialSerializer
    permission_classes = [IsFounderAdmin]


class TestimonialApproveView(APIView):
    permission_classes = [IsFounderAdmin]

    def post(self, request, pk):
        try:
            testimonial = Testimonial.objects.get(pk=pk)
        except Testimonial.DoesNotExist:
            return Response(
                {"detail": "Not found"},
                status=404,
            )

        testimonial.approved = True
        testimonial.save()

        return Response(
            TestimonialSerializer(testimonial).data
        )


class TestimonialDeleteView(generics.DestroyAPIView):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [IsFounderAdmin]