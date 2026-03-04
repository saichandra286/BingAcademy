from django.contrib import admin
from userauths.models import User, Profile

# Register your models here.
class profileAdmin(admin.ModelAdmin):
    list_display = ['user', 'full_name', 'country']

admin.site.register(User)
admin.site.register(Profile, profileAdmin)