from django.contrib.auth.models import AbstractUser
from django.db import models
from .managers import UserManager


class User(AbstractUser):
    objects = UserManager()

    USERNAME_FIELD = "email"

    REQUIRED_FIELDS = ["username", "first_name", "last_name"]

    email = models.EmailField(unique=True)

    phone_number = models.CharField(
        max_length=20,
        blank=True
    )

    profile_picture = models.ImageField(
        upload_to="profiles/",
        blank=True,
        null=True
    )

    date_of_birth = models.DateField(
        blank=True,
        null=True
    )


    USER_TYPES = (
        ("customer", "Customer"),
        ("staff", "Staff"),
        ("author", "Author"),
        ("publisher", "Publisher"),
        ("admin", "Admin"),
    )

    user_type = models.CharField(
        max_length=20,
        choices=USER_TYPES,
        default="customer"
    )

    email_verified = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        full_name = f"{self.first_name} {self.last_name}".strip()
        return full_name if full_name else self.email
class Address(models.Model):

    ADDRESS_TYPES = (
        ("home", "Home"),
        ("office", "Office"),
        ("billing", "Billing"),
        ("shipping", "Shipping"),
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="addresses"
    )

    address_type = models.CharField(
        max_length=20,
        choices=ADDRESS_TYPES,
        default="home"
    )

    full_name = models.CharField(max_length=200)

    phone_number = models.CharField(max_length=20)

    street_address = models.CharField(max_length=255)

    apartment = models.CharField(
        max_length=255,
        blank=True
    )

    city = models.CharField(max_length=100)

    county = models.CharField(max_length=100)

    postal_code = models.CharField(
        max_length=20,
        blank=True
    )

    country = models.CharField(
        max_length=100,
        default="Kenya"
    )

    is_default = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.full_name} ({self.address_type})"