from django.contrib import admin
from .models import Category, Book


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "parent",
        "is_active",
        "created_at",
    )

    list_filter = (
        "is_active",
    )

    search_fields = (
        "name",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "display_authors",
        "display_categories",
        "publisher",
        "book_type",
        "status",
        "physical_price",
        "digital_price",
        "physical_stock",
        "average_rating",
        "views",
        "total_sales",
        "is_featured",
        "is_available",
    )

    list_filter = (
        "categories",
        "book_type",
        "status",
        "is_available",
        "is_featured",
        "is_bestseller",
        "is_new_arrival",
        "language",
    )

    search_fields = (
        "title",
        "isbn",
        "authors__first_name",
        "authors__last_name",
        "publisher__name",
    )

    filter_horizontal = (
        "authors",
        "categories",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }

    @admin.display(description="Authors")
    def display_authors(self, obj):
        return ", ".join(str(author) for author in obj.authors.all())

    @admin.display(description="Categories")
    def display_categories(self, obj):
        return ", ".join(category.name for category in obj.categories.all())