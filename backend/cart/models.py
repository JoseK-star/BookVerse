from django.conf import settings
from django.db import models

from books.models import Book


class Cart(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="cart",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    def __str__(self):
        return f"{self.user.email}'s Cart"

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())


    @property
    def subtotal(self):
        return sum(item.total_price for item in self.items.all())

class CartItem(models.Model):

    PURCHASE_TYPES = (
        ("physical", "Physical"),
        ("digital", "Digital"),
    )

    cart = models.ForeignKey(
        Cart,
        on_delete=models.CASCADE,
        related_name="items",
    )

    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name="cart_items",
    )

    purchase_type = models.CharField(
        max_length=20,
        choices=PURCHASE_TYPES,
    )

    quantity = models.PositiveIntegerField(
        default=1,
    )


    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        unique_together = (
            "cart",
            "book",
            "purchase_type",
        )

    @property
    def total_price(self):
        return self.unit_price * self.quantity

    def __str__(self):
        return self.book.title

@property
def unit_price(self):
    if self.purchase_type == "digital":
        return self.book.discounted_digital_price

    return self.book.discounted_physical_price


    @property
    def total_price(self):
        return self.unit_price * self.quantity