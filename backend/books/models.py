from django.db import models
from django.utils.text import slugify

from authors.models import Author
from publishers.models import Publisher


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)
    image = models.ImageField(
        upload_to="categories/",
        blank=True,
        null=True
    )

    parent = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="subcategories"
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]
        verbose_name_plural = "Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Book(models.Model):

    BOOK_TYPES = (
        ("physical", "Physical"),
        ("digital", "Digital"),
        ("both", "Physical & Digital"),
    )

    BOOK_STATUS = (
        ("draft", "Draft"),
        ("published", "Published"),
        ("archived", "Archived"),
    )

    title = models.CharField(max_length=255)

    slug = models.SlugField(
        unique=True,
        blank=True
    )

    authors = models.ManyToManyField(
        Author,
        related_name="books"
    )

    publisher = models.ForeignKey(
        Publisher,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="books"
    )

    categories = models.ManyToManyField(
        Category,
        related_name="books"
    )

    isbn = models.CharField(
        max_length=20,
        unique=True
    )

    edition = models.CharField(
        max_length=50,
        blank=True
    )

    language = models.CharField(
        max_length=50,
        default="English"
    )

    publication_date = models.DateField()

    pages = models.PositiveIntegerField()

    description = models.TextField()

    cover_image = models.ImageField(
        upload_to="books/covers/"
    )

    pdf_file = models.FileField(
        upload_to="books/pdfs/",
        blank=True,
        null=True
    )

    preview_pdf = models.FileField(
        upload_to="books/previews/",
        blank=True,
        null=True
    )

    book_type = models.CharField(
        max_length=20,
        choices=BOOK_TYPES,
        default="physical"
    )

    status = models.CharField(
        max_length=20,
        choices=BOOK_STATUS,
        default="draft"
    )

    currency = models.CharField(
        max_length=10,
        default="KES"
    )

    physical_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    digital_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    discount_percent = models.PositiveIntegerField(default=0)

    physical_stock = models.PositiveIntegerField(default=0)

    weight = models.DecimalField(
        max_digits=6,
        decimal_places=2,
        default=0
    )

    dimensions = models.CharField(
        max_length=100,
        blank=True
    )

    file_size = models.PositiveIntegerField(
        default=0,
        help_text="Size in MB"
    )

    download_limit = models.PositiveIntegerField(default=3)

    preview_pages = models.PositiveIntegerField(default=10)

    views = models.PositiveIntegerField(default=0)

    total_sales = models.PositiveIntegerField(default=0)

    average_rating = models.DecimalField(
        max_digits=3,
        decimal_places=2,
        default=0
    )

    total_reviews = models.PositiveIntegerField(
        default=0
    )

    is_featured = models.BooleanField(default=False)

    is_bestseller = models.BooleanField(default=False)

    is_new_arrival = models.BooleanField(default=True)

    is_available = models.BooleanField(default=True)

    meta_title = models.CharField(
        max_length=255,
        blank=True
    )

    meta_description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)

        super().save(*args, **kwargs)

    @property
    def discounted_physical_price(self):
        if self.discount_percent == 0:
            return self.physical_price

        return self.physical_price - (
            self.physical_price * self.discount_percent / 100
        )

    @property
    def discounted_digital_price(self):
        if self.discount_percent == 0:
            return self.digital_price

        return self.digital_price - (
            self.digital_price * self.discount_percent / 100
        )

    def __str__(self):
        return self.title