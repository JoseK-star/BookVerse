from rest_framework import serializers

from authors.models import Author
from publishers.models import Publisher
from .models import Book, Category
from reviews.models import Review

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
        ]


class BookReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.get_full_name",
        read_only=True,
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "user_name",
            "rating",
            "comment",
            "created_at",
        ]

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = [
            "id",
            "first_name",
            "last_name",
        ]


class PublisherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Publisher
        fields = [
            "id",
            "name",
        ]


class BookReadSerializer(serializers.ModelSerializer):

    authors = AuthorSerializer(
        many=True,
        read_only=True,
    )

    publisher = PublisherSerializer(
        read_only=True,
    )

    categories = CategorySerializer(
        many=True,
        read_only=True,
    )

    reviews = BookReviewSerializer(
        many=True,
        read_only=True,
    )

    average_rating = serializers.DecimalField(
        max_digits=3,
        decimal_places=2,
        read_only=True,
    )

    total_reviews = serializers.IntegerField(
        read_only=True,
    )

    discounted_physical_price = serializers.ReadOnlyField()

    discounted_digital_price = serializers.ReadOnlyField()

    class Meta:
        model = Book
        fields = "__all__"


class BookWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = Book
        fields = "__all__"

