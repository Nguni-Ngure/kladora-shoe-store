from django.contrib import admin
from .models import MtumbaShoe, MtumbaShoeImage

class MtumbaShoeImageInline(admin.TabularInline):
    model = MtumbaShoeImage
    extra = 1

@admin.register(MtumbaShoe)
class MtumbaShoeAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'size', 'price', 'is_sold', 'created_at']
    list_editable = ['is_sold']
    list_filter = ['brand', 'is_sold']
    search_fields = ['name', 'brand']
    inlines = [MtumbaShoeImageInline]