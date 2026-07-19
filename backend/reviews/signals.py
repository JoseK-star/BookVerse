from django.db.models import Avg
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from books.models import Book
from .models import Review


def update_book_rating(book):
    reviews = book.reviews.all()

    average = reviews.aggregate(
        Avg("rating")
    )["rating__avg"] or 0

    book.average_rating = round(average, 2)
    book.total_reviews = reviews.count()

    book.save(
        update_fields=[
            "average_rating",
            "total_reviews",
        ]
    )


@receiver(post_save, sender=Review)
def review_saved(sender, instance, **kwargs):
    update_book_rating(instance.book)


@receiver(post_delete, sender=Review)
def review_deleted(sender, instance, **kwargs):
    update_book_rating(instance.book)