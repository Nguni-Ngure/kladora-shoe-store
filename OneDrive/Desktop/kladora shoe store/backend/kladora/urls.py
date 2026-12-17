from django.contrib import admin
from django.urls import path, include
from mtumba.views import mtumba_share_view
from .sitemap_views import robots_txt, sitemap_xml

urlpatterns = [
    path('robots.txt', robots_txt),
    path('sitemap.xml', sitemap_xml),
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/', include('products.urls')),
    path('api/', include('orders.urls')),
    path('api/payments/', include('payments.urls')),
    path('api/newsletter/', include('newsletter.urls')),
    path('api/mtumba/', include('mtumba.urls')),
    path('mtumba/share/<int:pk>/', mtumba_share_view, name='mtumba-share'),
]