import django_filters

from .models import Book


class BookFilter(django_filters.FilterSet):

    min_price = django_filters.NumberFilter(
        field_name="physical_price",
        lookup_expr="gte",
    )

    max_price = django_filters.NumberFilter(
        field_name="physical_price",
        lookup_expr="lte",
    )

    min_rating = django_filters.NumberFilter(
        field_name="average_rating",
        lookup_expr="gte",
    )

    class Meta:
        model = Book

        fields = [
            "categories",
            "publisher",
            "book_type",
            "language",
            "status",
            "is_featured",
            "is_bestseller",
            "is_new_arrival",
            "is_available",
        ]