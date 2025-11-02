from rest_framework import serializers
from .models import ProductEligibility

class ProductEligibilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductEligibility
        fields = '__all__'
