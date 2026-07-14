from django.urls import path
from .views import (CartView, CartAddItemView, CartItemDetailView,
                     OrderCreateView, MyOrdersView, AllOrdersView)
from .views import OrderStatusUpdateView
from .views import SalesAnalyticsView

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/add/', CartAddItemView.as_view(), name='cart-add'),
    path('cart/item/<int:pk>/', CartItemDetailView.as_view(), name='cart-item'),
    path('orders/', OrderCreateView.as_view(), name='order-create'),
    path('orders/mine/', MyOrdersView.as_view(), name='orders-mine'),
    path('orders/all/', AllOrdersView.as_view(), name='orders-all'),
    path('orders/<int:pk>/status/', OrderStatusUpdateView.as_view(), name='order-status-update'),
    path('orders/analytics/', SalesAnalyticsView.as_view(), name='sales-analytics'),
]