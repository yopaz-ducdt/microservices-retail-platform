from django.db import models


class LaptopBrand(models.Model):
    name = models.CharField(max_length=100, unique=True)
    logo = models.ImageField(upload_to='brands/', null=True, blank=True)

    def __str__(self):
        return self.name


class Laptop(models.Model):
    STATUS_CHOICES = [
        ('active', 'Đang bán'),
        ('inactive', 'Ngừng bán'),
        ('out_of_stock', 'Hết hàng'),
    ]

    name = models.CharField(max_length=200)
    brand = models.ForeignKey(LaptopBrand, on_delete=models.SET_NULL, null=True, blank=True, related_name='laptops')
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=0)
    stock_quantity = models.IntegerField(default=0)
    image = models.ImageField(upload_to='laptops/', null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')

    # Specs
    cpu = models.CharField(max_length=100, blank=True)
    ram = models.CharField(max_length=50, blank=True)
    storage = models.CharField(max_length=100, blank=True)
    display = models.CharField(max_length=100, blank=True)
    gpu = models.CharField(max_length=100, blank=True)
    battery = models.CharField(max_length=50, blank=True)
    weight = models.CharField(max_length=30, blank=True)
    os = models.CharField(max_length=50, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name
