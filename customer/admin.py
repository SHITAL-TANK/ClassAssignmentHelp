
from django.contrib import admin
from .models import Customer


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'contact_number', 'user')
    search_fields = ('full_name', 'contact_number', 'user__email')
