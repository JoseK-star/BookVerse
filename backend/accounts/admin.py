from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User, Address


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        "username",
        "email",
        "user_type",
        "is_staff",
        "email_verified",
    )

    fieldsets = UserAdmin.fieldsets + (
        (
            "BookVerse Information",
            {
                "fields": (
                    "phone_number",
                    "profile_picture",
                    "date_of_birth",
                    "user_type",
                    "email_verified",
                )
            },
        ),
    )

@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):

    list_display = (
        "full_name",
        "user",
        "address_type",
        "city",
        "country",
        "is_default",
    )

    list_filter = (
        "country",
        "address_type",
        "is_default",
    )

    search_fields = (
        "full_name",
        "city",
        "phone_number",
    )