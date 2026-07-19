from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .filters import BookFilter
from .models import Book
from .serializers import (
    BookReadSerializer,
    BookWriteSerializer,
)
from .permissions import IsAdminOrReadOnly
from .pagination import BookPagination

class BookViewSet(viewsets.ModelViewSet):
    def get_serializer_class(self):
        if self.request.method in ["POST", "PUT", "PATCH"]:
            return BookWriteSerializer

        return BookReadSerializer
    permission_classes = [IsAdminOrReadOnly]

    queryset = (
        Book.objects
        .prefetch_related("authors", "categories")
        .select_related("publisher")
    )

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_class = BookFilter

    search_fields = [
        "title",
        "isbn",
        "authors__first_name",
        "authors__last_name",
        "publisher__name",
    ]

    ordering_fields = [
        "title",
        "physical_price",
        "digital_price",
        "publication_date",
        "average_rating",
        "views",
        "total_sales",
        "created_at",
    ]

    lookup_field = "slug"
    
    ordering = ["-created_at"]

    def get_queryset(self):
        queryset = super().get_queryset()

        # Public users only see published & available books
        if not (
            self.request.user.is_authenticated
            and self.request.user.is_staff
        ):
            queryset = queryset.filter(
                status="published",
                is_available=True,
            )

        return queryset
    
    @action(detail=False, methods=["get"])
    def featured(self, request):
        books = self.get_queryset().filter(is_featured=True)

        serializer = BookReadSerializer(
            books,
            many=True
        )

        return Response(serializer.data)
    
    @action(detail=False, methods=["get"])
    def bestsellers(self, request):
        books = self.get_queryset().filter(
            is_bestseller=True
        )

        serializer = BookReadSerializer(
            books,
            many=True
        )

        return Response(serializer.data)
    
    @action(detail=False, methods=["get"])
    def new_arrivals(self, request):
        books = self.get_queryset().filter(
            is_new_arrival=True
        )

        serializer = BookReadSerializer(
            books,
            many=True
        )

        return Response(serializer.data)
