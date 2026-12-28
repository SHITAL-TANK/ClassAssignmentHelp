from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),

    # Public Website
    path('', include('content.urls')),

    # User Panel
    path('customer/', include('customer.urls')),
    path('orders/', include('orders.urls')),

    # Web Admin
    path('web-admin/', include('web_admin.urls')),
    path('payment/', include('payment.urls')),
    path('contact/', include('contact.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )