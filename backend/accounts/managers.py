from django.contrib.auth.base_user import BaseUserManager
from django.utils.text import slugify


class UserManager(BaseUserManager):
    use_in_migrations = True

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("An email address is required.")

        email = self.normalize_email(email)

        # Generate a username if one wasn't provided
        username = extra_fields.get("username")

        if not username:
            first_name = extra_fields.get("first_name", "")
            last_name = extra_fields.get("last_name", "")

            base_username = slugify(f"{first_name}-{last_name}")

            if not base_username:
                base_username = email.split("@")[0]

            username = base_username
            counter = 1

            while self.model.objects.filter(username=username).exists():
                username = f"{base_username}{counter}"
                counter += 1

            extra_fields["username"] = username

        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")

        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(email, password, **extra_fields)