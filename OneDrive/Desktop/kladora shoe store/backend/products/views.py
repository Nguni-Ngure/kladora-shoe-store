from rest_framework import viewsets
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer
from .permissions import IsFounderAdminOrReadOnly
from accounts.utils import log_action


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsFounderAdminOrReadOnly]
    lookup_field = 'slug'

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer
    permission_classes = [IsFounderAdminOrReadOnly]
    lookup_field = 'slug'

    def perform_create(self, serializer):
        product = serializer.save(created_by=self.request.user)
        log_action(self.request.user, 'created_product', 'Product', product.id, {'name': product.name})

    def perform_update(self, serializer):
        product = serializer.save()
        log_action(self.request.user, 'updated_product', 'Product', product.id, {'name': product.name})

    def perform_destroy(self, instance):
        log_action(self.request.user, 'deleted_product', 'Product', instance.id, {'name': instance.name})
        instance.delete()