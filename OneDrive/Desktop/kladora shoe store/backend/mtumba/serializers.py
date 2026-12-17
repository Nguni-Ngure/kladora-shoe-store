from rest_framework import serializers
from .models import MtumbaShoe, MtumbaShoeImage

class MtumbaShoeImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = MtumbaShoeImage
        fields = ['id', 'image', 'is_primary']

    def get_image(self, obj):
        return obj.image.url if obj.image else None


class MtumbaShoeSerializer(serializers.ModelSerializer):
    images = MtumbaShoeImageSerializer(many=True, read_only=True)

    class Meta:
        model = MtumbaShoe
        fields = ['id', 'name', 'brand', 'size', 'price', 'images', 'is_sold', 'created_at']
        read_only_fields = ['id', 'created_at']