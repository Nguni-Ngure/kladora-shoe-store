from django.urls import path
from .views import (CartView, CartAddItemView, CartItemDetailView,
                     OrderCreateView, MyOrdersView, AllOrdersView)
from .views import OrderStatusUpdateView
from .views import SalesAnalyticsView
from .views import (TestimonialCreateView, TestimonialListView,
                     TestimonialAdminListView, TestimonialApproveView, TestimonialDeleteView)

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/add/', CartAddItemView.as_view(), name='cart-add'),
    path('cart/item/<int:pk>/', CartItemDetailView.as_view(), name='cart-item'),
    path('orders/', OrderCreateView.as_view(), name='order-create'),
    path('orders/mine/', MyOrdersView.as_view(), name='orders-mine'),
    path('orders/all/', AllOrdersView.as_view(), name='orders-all'),
    path('orders/<int:pk>/status/', OrderStatusUpdateView.as_view(), name='order-status-update'),
    path('orders/analytics/', SalesAnalyticsView.as_view(), name='sales-analytics'),
    path('testimonials/', TestimonialCreateView.as_view(), name='testimonial-create'),
    path('testimonials/approved/', TestimonialListView.as_view(), name='testimonial-list'),
    path('testimonials/admin/', TestimonialAdminListView.as_view(), name='testimonial-admin-list'),
    path('testimonials/<int:pk>/approve/', TestimonialApproveView.as_view(), name='testimonial-approve'),
    path('testimonials/<int:pk>/delete/', TestimonialDeleteView.as_view(), name='testimonial-delete'),
]