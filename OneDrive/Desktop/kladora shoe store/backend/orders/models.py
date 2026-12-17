from django.db import models
from django.conf import settings
from products.models import Product, ProductSize, ProductColor
from mtumba.models import MtumbaShoe


class Cart(models.Model):
    """
    A cart belongs to EITHER a logged-in user OR an anonymous guest session
    — never both. Guests (customers) never log in, so `user` stays null for
    them and `session_key` (tied to Django's session cookie) identifies
    their cart instead. Founders/staff testing the site while logged in
    still get the original per-user cart behavior.
    """
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='cart',
        null=True,
        blank=True,
    )
    session_key = models.CharField(max_length=40, null=True, blank=True, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        if self.user:
            return f"Cart - {self.user.username}"
        return f"Cart - guest ({self.session_key})"

    @property
    def total_price(self):
        return sum(item.subtotal for item in self.items.all())


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, null=True, blank=True)
    size = models.ForeignKey(ProductSize, on_delete=models.CASCADE, null=True, blank=True)
    color = models.ForeignKey(ProductColor, on_delete=models.SET_NULL, null=True, blank=True)
    mtumba_shoe = models.ForeignKey(MtumbaShoe, on_delete=models.CASCADE, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        unique_together = ('cart', 'product', 'size', 'color', 'mtumba_shoe')

    @property
    def subtotal(self):
        if self.mtumba_shoe:
            return self.mtumba_shoe.price * self.quantity
        price = self.product.discount_price or self.product.price
        return price * self.quantity

    def __str__(self):
        if self.mtumba_shoe:
            return f"{self.mtumba_shoe.name} x{self.quantity}"
        return f"{self.product.name} x{self.quantity}"

class Order(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    )
    # customer stays null for guest orders — which is now the normal case.
    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='orders',
    )
    # Guests never have an account, so we capture contact details directly
    # on the order instead of relying on a user record.
    guest_name = models.CharField(max_length=150, blank=True, default='')
    guest_phone = models.CharField(max_length=20, blank=True, default='')

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending', db_index=True)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    shipping_address = models.TextField()
    payment_method = models.CharField(
        max_length=20, choices=(('mpesa', 'M-Pesa'), ('card', 'Card')), default='mpesa'
    )
    idempotency_key = models.CharField(max_length=64, unique=True, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        who = self.customer.username if self.customer else (self.guest_name or "Guest")
        return f"Order #{self.id} - {who}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True)
    mtumba_shoe = models.ForeignKey(MtumbaShoe, on_delete=models.SET_NULL, null=True, blank=True)
    size = models.CharField(max_length=20, blank=True)
    color = models.CharField(max_length=50, blank=True)
    quantity = models.PositiveIntegerField()
    price_at_purchase = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        if self.mtumba_shoe:
            return f"{self.mtumba_shoe.name} x{self.quantity}"
        return f"{self.product} x{self.quantity}"
        
class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    text = models.TextField()
    approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({'approved' if self.approved else 'pending'})"