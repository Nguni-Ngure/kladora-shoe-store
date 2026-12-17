from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from django.shortcuts import get_object_or_404
from orders.models import Order
from django.utils import timezone
from datetime import timedelta
from .models import Payment
from .mpesa import stk_push


class STKPushView(APIView):
    throttle_scope = 'stk_push'
    permission_classes = [AllowAny]
    authentication_classes = []  # guests never carry a JWT — this must not require IsAuthenticated

    def post(self, request):
        order_id = request.data.get('order_id')
        phone_number = request.data.get('phone_number')
        # No longer filtered by customer=request.user — guest orders have
        # customer=None, so that filter would 404 on every real order now.
        order = get_object_or_404(Order, id=order_id)

        if order.status == 'paid':
          return Response(
            {"error": "This order has already been paid for."},
            status=status.HTTP_400_BAD_REQUEST,
          )
        recent_cutoff = timezone.now() - timedelta(minutes=2)
        existing_pending = Payment.objects.filter(
          order=order, status='pending', created_at__gte=recent_cutoff
        ).first()
        if existing_pending:
          return Response(
          {"error": "A payment request is already pending for this order. Check your phone."},
          status=status.HTTP_409_CONFLICT,
          )    

        payment = Payment.objects.create(
            order=order,
            phone_number=phone_number,
            amount=order.total_amount,
            status='pending',
        )

        response_data = stk_push(phone_number, order.total_amount, order.id)
        print("MPESA RESPONSE:", response_data)  # TEMPORARY DEBUG LINE

        payment.checkout_request_id = response_data.get('CheckoutRequestID')
        payment.save()

        return Response(response_data, status=status.HTTP_200_OK)


class MpesaCallbackView(APIView):
    permission_classes = [AllowAny], 

    def post(self, request):
        data = request.data
        callback = data.get('Body', {}).get('stkCallback', {})
        checkout_request_id = callback.get('CheckoutRequestID')
        result_code = callback.get('ResultCode')

        try:
            payment = Payment.objects.get(checkout_request_id=checkout_request_id)
        except Payment.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

        payment.raw_callback_data = data

        if result_code == 0:
            payment.status = 'success'
            items = callback.get('CallbackMetadata', {}).get('Item', [])
            for item in items:
                if item.get('Name') == 'MpesaReceiptNumber':
                    payment.transaction_id = item.get('Value')
            payment.order.status = 'paid'
            payment.order.save()
        else:
            payment.status = 'failed'

        payment.save()
        return Response({"ResultCode": 0, "ResultDesc": "Accepted"})