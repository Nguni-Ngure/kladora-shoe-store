from django.db import models
from cloudinary.models import CloudinaryField

class MtumbaShoe(models.Model):
    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100)
    size = models.CharField(max_length=20)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_sold = models.BooleanField(default=False, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.brand}, size {self.size}) — {'sold' if self.is_sold else 'available'}"

    class Meta:
        ordering = ['-created_at']


class MtumbaShoeImage(models.Model):
    shoe = models.ForeignKey(MtumbaShoe, on_delete=models.CASCADE, related_name='images')
    image = CloudinaryField('image')
    is_primary = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.shoe.name} - image"