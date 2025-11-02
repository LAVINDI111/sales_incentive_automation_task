from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import ProductEligibility
from .serializers import ProductEligibilitySerializer

class ProductEligibilityViewSet(viewsets.ModelViewSet):
    queryset = ProductEligibility.objects.all().order_by('-created_at')
    serializer_class = ProductEligibilitySerializer

