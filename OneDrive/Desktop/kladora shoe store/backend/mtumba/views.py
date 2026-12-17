from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.shortcuts import render, get_object_or_404
from .models import MtumbaShoe
from .serializers import MtumbaShoeSerializer

class MtumbaListView(generics.ListAPIView):
    serializer_class = MtumbaShoeSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return MtumbaShoe.objects.filter(is_sold=False)

def mtumba_share_view(request, pk):
    shoe = get_object_or_404(MtumbaShoe, pk=pk)
    primary_image = shoe.images.filter(is_primary=True).first() or shoe.images.first()
    image_url = primary_image.image.url if primary_image else ''
    return render(request, 'mtumba/share.html', {'shoe': shoe, 'image_url': image_url})
    
class MtumbaDetailView(generics.RetrieveAPIView):
    queryset = MtumbaShoe.objects.all()
    serializer_class = MtumbaShoeSerializer
    permission_classes = [AllowAny]    