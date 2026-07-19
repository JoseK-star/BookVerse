from rest_framework import serializers

from .models import Review


class ReviewSerializer(serializers.ModelSerializer):

    user_name = serializers.CharField(
        source="user.get_full_name",
        read_only=True,
    )

    class Meta:
        model = Review

        fields = [
            "id",
            "book",
            "user",
            "user_name",
            "rating",
            "comment",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "user",
            "created_at",
            "updated_at",
        ]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )
        return value
    
    def validate(self, attrs):
        request = self.context["request"]

        if request.method == "POST":
            if Review.objects.filter(
                user=request.user,
                book=attrs["book"],
            ).exists():
                raise serializers.ValidationError(
                    "You have already reviewed this book."
                )

        return attrs