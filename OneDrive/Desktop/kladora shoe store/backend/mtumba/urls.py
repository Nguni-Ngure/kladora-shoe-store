from django.urls import path
from .views import MtumbaListView, MtumbaDetailView

urlpatterns = [
    path('', MtumbaListView.as_view(), name='mtumba-list'),
    path('<int:pk>/', MtumbaDetailView.as_view(), name='mtumba-detail'),
]

