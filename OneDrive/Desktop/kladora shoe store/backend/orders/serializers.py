from rest_framework import serializers
from .models import Cart, CartItem, Order, OrderItem
from products.serializers import ProductSerializer, ProductSizeSerializer, ProductColorSerializer
from .models import Testimonial
from mtumba.serializers import MtumbaShoeSerializer


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    size = ProductSizeSerializer(read_only=True)
    color = ProductColorSerializer(read_only=True)
    mtumba_shoe = MtumbaShoeSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True, required=False)
    size_id = serializers.IntegerField(write_only=True, required=False)
    color_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    mtumba_shoe_id = serializers.IntegerField(write_only=True, required=False)
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'size', 'product_id', 'size_id', 'color', 'color_id',
                  'mtumba_shoe', 'mtumba_shoe_id', 'quantity', 'subtotal']


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total_price = serializers.ReadOnlyField()

    class Meta:
        model = Cart
        fields = ['id', 'items', 'total_price']


class OrderItemSerializer(serializers.ModelSerializer):
    mtumba_shoe = MtumbaShoeSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'mtumba_shoe', 'size', 'color', 'quantity', 'price_at_purchase']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'customer', 'guest_name', 'guest_phone', 'status',
            'total_amount', 'shipping_address', 'payment_method', 'items',
            'created_at',
        ]
        read_only_fields = ['id', 'customer', 'total_amount', 'created_at']

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'text', 'approved', 'created_at']
        read_only_fields = ['id', 'approved', 'created_at']        