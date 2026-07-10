from django.urls import path
from .views import STKPushView, MpesaCallbackView

urlpatterns = [
    path('mpesa/stk-push/', STKPushView.as_view(), name='mpesa-stk-push'),
    path('mpesa/callback/', MpesaCallbackView.as_view(), name='mpesa-callback'),
]