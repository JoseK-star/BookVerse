from rest_framework import viewsets

from .models import Review
from .permissions import IsReviewOwnerOrReadOnly
from .serializers import ReviewSerializer


class ReviewViewSet(viewsets.ModelViewSet):

    serializer_class = ReviewSerializer
    permission_classes = [IsReviewOwnerOrReadOnly]

    queryset = (
        Review.objects
        .select_related(
            "user",
            "book",
        )
    )

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user
        )