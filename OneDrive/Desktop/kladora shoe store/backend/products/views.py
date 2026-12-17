from rest_framework import viewsets
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer
from .permissions import IsFounderAdminOrReadOnly
from accounts.utils import log_action
from rest_framework.pagination import PageNumberPagination
from django.core.cache import cache
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsFounderAdminOrReadOnly]
    lookup_field = 'slug'

class ProductPagination(PageNumberPagination):
    page_size = 20
    page_size_query_param = 'page_size'
    max_page_size = 100


from django.core.cache import cache
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.filter(is_active=True).select_related('category').prefetch_related('images', 'colors', 'sizes')
    serializer_class = ProductSerializer
    permission_classes = [IsFounderAdminOrReadOnly]
    lookup_field = 'slug'
    pagination_class = ProductPagination

    @method_decorator(cache_page(60 * 5, key_prefix='products_list'))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    def perform_create(self, serializer):
        product = serializer.save(created_by=self.request.user)
        log_action(self.request.user, 'created_product', 'Product', product.id, {'name': product.name})
        cache.delete_pattern('*products_list*')

    def perform_update(self, serializer):
        product = serializer.save()
        log_action(self.request.user, 'updated_product', 'Product', product.id, {'name': product.name})
        cache.delete_pattern('*products_list*')

    def perform_destroy(self, instance):
        log_action(self.request.user, 'deleted_product', 'Product', instance.id, {'name': instance.name})
        instance.delete()
        cache.delete_pattern('*products_list*')