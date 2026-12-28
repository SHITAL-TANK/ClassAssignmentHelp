
from django.contrib import admin
from .models import Order


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'customer',
        'service_name',
        'amount',
        'status',
        'created_at'
    )

    list_filter = ('status', 'created_at')
    search_fields = (
        'service_name',
        'customer__full_name'
    )
