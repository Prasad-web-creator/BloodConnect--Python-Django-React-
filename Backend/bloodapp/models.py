from django.db import models

# Create your models here.

class donor(models.Model):
    donar_name = models.CharField(max_length=30)
    email = models.EmailField(max_length=30)
    mobile_no = models.CharField(max_length=30)
    password = models.CharField(max_length=255)
    blood_group = models.CharField(max_length=10)
    location = models.CharField(max_length=100)
    
    def __str__(self):
        return self.donar_name
    
    
class recipient(models.Model):
    recipient_name = models.CharField(max_length=30)
    email = models.EmailField(max_length=30)
    mobile_no = models.CharField(max_length=30)
    password = models.CharField(max_length=255)
    blood_group = models.CharField(max_length=10)
    location = models.CharField(max_length=100)
    
    def __str__(self):
        return self.recipient_name
    
    
class hospital(models.Model):
    hospital_name = models.CharField(max_length=30)
    email = models.EmailField(max_length=30)
    mobile_no = models.CharField(max_length=30)
    password = models.CharField(max_length=255)
    location = models.CharField(max_length=100)
    
    def __str__(self):
        return self.hospital_name
    
class bloodbanks(models.Model):
    blood_bank_name = models.CharField(max_length=30)
    email = models.EmailField(max_length=30)
    mobile_no = models.CharField(max_length=30)
    password = models.CharField(max_length=255)
    location = models.CharField(max_length=100)
    
    def __str__(self):
        return self.blood_bank_name