from django.db import models

# Create your models here.
class ProductEligibility(models.Model):
    product_name = models.CharField(max_length=255)
    pcr = models.BooleanField(default=False)
    status = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    created_user = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.product_name