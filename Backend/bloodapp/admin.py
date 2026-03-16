from django.contrib import admin
from .models import donor,recipient,hospital,bloodbanks

# Register your models here.

admin.site.register(donor)
admin.site.register(recipient)
admin.site.register(hospital)
admin.site.register(bloodbanks)


