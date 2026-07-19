from django.contrib import admin
from .models import Publisher


@admin.register(Publisher)
class PublisherAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "country",
        "website",
    )

    search_fields = (
        "name",
        "country",
    )

    list_filter = (
        "country",
    )