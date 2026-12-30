from django.shortcuts import render


def register_view(request):
    return render(request, 'customer/register.html')


def login_view(request):
    return render(request, 'customer/login.html')