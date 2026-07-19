# BookVerse Django Backend Setup Guide

This guide covers setting up the Django + PostgreSQL backend for BookVerse. The Next.js frontend in this project connects to this backend via REST APIs.

## Project Structure

```
bookverse-backend/
├── manage.py
├── requirements.txt
├── .env
├── .env.example
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   ├── asgi.py
│   └── celery.py
├── apps/
│   ├── auth/
│   │   ├── models.py (CustomUser, Profile)
│   │   ├── views.py (Cookie-based auth endpoints)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── permissions.py
│   │   └── utils.py
│   ├── books/
│   │   ├── models.py (Book, Author, Genre, Review, Rating)
│   │   ├── views.py (CRUD, search, recommendations)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── filters.py (Advanced search)
│   │   ├── permissions.py
│   │   ├── validators.py
│   │   └── recommendations.py
│   ├── cart/
│   │   ├── models.py (Cart, CartItem)
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── permissions.py
│   ├── orders/
│   │   ├── models.py (Order, OrderItem, Shipment)
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── permissions.py
│   │   └── signals.py
│   ├── payments/
│   │   ├── models.py (Payment, Transaction, PaymentGateway)
│   │   ├── views.py (Multi-gateway webhook handlers)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── stripe_handler.py
│   │   ├── paypal_handler.py
│   │   ├── flutterwave_handler.py (M-Pesa)
│   │   ├── paystack_handler.py (M-Pesa)
│   │   └── permissions.py
│   ├── digital_books/
│   │   ├── models.py (DigitalBook, License, DownloadLog, SignedDownloadLink)
│   │   ├── views.py (Signed URLs, DRM, access control)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── permissions.py
│   │   ├── file_manager.py (S3/Cloudinary integration)
│   │   ├── drm_handler.py (Watermarking, download limits)
│   │   └── preview_handler.py
│   ├── preview/
│   │   ├── models.py (PreviewProgress)
│   │   ├── views.py (Reader, progress tracking)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── permissions.py
│   ├── recommendations/
│   │   ├── models.py (BookRecommendation, UserPreference)
│   │   ├── views.py (Similar, bought together, personalized)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── ai_engine.py
│   │   └── tasks.py (Celery)
│   ├── notifications/
│   │   ├── models.py (Notification, CeleryTask)
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── tasks.py (Email, invoices, confirmations)
│   │   ├── email_templates/
│   │   │   ├── order_confirmation.html
│   │   │   ├── payment_confirmation.html
│   │   │   └── invoice.html
│   │   └── permissions.py
│   └── admin_panel/
│       ├── models.py
│       ├── views.py (Analytics dashboard)
│       ├── serializers.py
│       ├── urls.py
│       ├── analytics.py
│       └── permissions.py
```

## Key Features to Implement

### 1. Authentication (Cookie-Based)
- **Framework**: Django's built-in session authentication with HttpOnly Secure Cookies
- **Endpoints**:
  - `POST /api/auth/register/` - User registration
  - `POST /api/auth/login/` - Login (sets SessionID cookie)
  - `POST /api/auth/logout/` - Logout (clears cookie)
  - `GET /api/auth/me/` - Current user info
  - `PUT /api/auth/profile/` - Update profile
  - `POST /api/auth/forgot-password/` - Password reset request (sends email via Celery)
  - `POST /api/auth/reset-password/` - Password reset confirmation

**Why HttpOnly Cookies over JWT?**
- More secure: Cookies are inaccessible to JavaScript (prevents XSS)
- Automatic: Browser handles cookie transmission automatically
- CSRF protection: Built-in with Django's CSRF middleware

### 2. Books & Advanced Search
- **Models**: Book, Author, Genre, Review, Rating
- **Search Filters**: title, author, ISBN, publisher, category, language, year, price, rating
- **Full-text search** via PostgreSQL
- **Endpoints**:
  - `GET /api/books/` - List with pagination
  - `GET /api/books/{id}/` - Book details
  - `GET /api/books/search/` - Advanced search
  - `GET /api/books/featured/` - Featured books
  - `GET /api/categories/` - Categories list
  - `GET /api/genres/` - Genres list

### 3. Shopping System
- **Models**: Cart, CartItem, Wishlist
- **Endpoints**:
  - `GET /api/cart/` - Get cart
  - `POST /api/cart/items/` - Add to cart
  - `PUT /api/cart/items/{id}/` - Update quantity
  - `DELETE /api/cart/items/{id}/` - Remove item
  - `GET /api/wishlist/` - Get wishlist
  - `POST /api/wishlist/` - Add to wishlist
  - `DELETE /api/wishlist/{id}/` - Remove from wishlist

### 4. Orders Management
- **Models**: Order, OrderItem, Shipment
- **Status**: pending, completed, failed, cancelled
- **Endpoints**:
  - `GET /api/orders/` - User's orders
  - `GET /api/orders/{id}/` - Order details
  - `POST /api/orders/` - Create order
  - `PUT /api/orders/{id}/status/` - Update status

### 5. Multi-Gateway Payments
Support for **Stripe, PayPal, Flutterwave (M-Pesa), Paystack (M-Pesa)**

**Endpoints**:
- `GET /api/payments/gateways/` - Available gateways
- `POST /api/payments/stripe/create-intent/` - Stripe payment intent
- `POST /api/payments/paypal/create-order/` - PayPal order
- `POST /api/payments/flutterwave/create-intent/` - Flutterwave (M-Pesa)
- `POST /api/payments/paystack/create-intent/` - Paystack (M-Pesa)
- `POST /api/payments/confirm/` - Confirm payment
- `POST /api/payments/webhooks/stripe/` - Stripe webhook (public)
- `POST /api/payments/webhooks/paypal/` - PayPal webhook (public)
- `POST /api/payments/webhooks/flutterwave/` - Flutterwave webhook (public)
- `POST /api/payments/webhooks/paystack/` - Paystack webhook (public)

**Implementation Details**:
- Use `django-stripe-webhook-endpoint` for Stripe webhooks
- PayPal IPN (Instant Payment Notification) handling
- Flutterwave & Paystack webhook handlers
- Mark orders as completed when payment succeeds
- Trigger Celery tasks for invoices/confirmations

### 6. Digital Books & DRM Protection
- **Models**: DigitalBook, License, DownloadLog, SignedDownloadLink
- **Features**:
  - Signed URLs (valid 1 hour)
  - Encrypted storage
  - Download limits (e.g., max 3 downloads)
  - Watermarking
  - Ownership verification
- **File Storage**: Amazon S3 or Cloudinary (not in project directory)
- **Endpoints**:
  - `GET /api/library/` - User's digital books
  - `POST /api/library/{id}/download/initiate/` - Get signed download link
  - `POST /api/library/{id}/validate-ownership/` - Verify ownership

**Implementation**:
```python
# Generate signed URLs (1 hour expiration)
def generate_download_link(digital_book, user):
    link = SignedDownloadLink.objects.create(
        digital_book=digital_book,
        user=user,
        expires_at=now() + timedelta(hours=1),
    )
    return generate_signed_s3_url(digital_book.file_url, expires_in=3600)
```

### 7. Preview Reader
- **Model**: PreviewProgress
- **Features**:
  - Extract first 5-20 pages
  - Watermark preview pages
  - Track reading progress per user
  - Purchase overlay at preview limit
- **Endpoints**:
  - `GET /api/preview/{id}/` - Get preview (watermarked)
  - `POST /api/preview/{id}/progress/` - Save progress
  - `GET /api/preview/{id}/progress/` - Get progress

### 8. AI Recommendation Engine
- **Model**: BookRecommendation, UserPreference
- **Types**: similar, bought_together, personalized, continue_reading
- **Endpoints**:
  - `GET /api/recommendations/similar/{id}/` - Similar books
  - `GET /api/recommendations/also-bought/{id}/` - Readers also bought
  - `GET /api/recommendations/personalized/` - Personalized (auth required)
  - `GET /api/recommendations/continue-reading/` - Continue reading

**Implementation**:
```python
# Celery task to compute recommendations periodically
@periodic_task(run_every=crontab(hour=0, minute=0))  # Daily at midnight
def compute_recommendations():
    # Find similar books by genre/author
    # Find books bought together
    # Generate personalized recs based on user preferences
```

### 9. Async Tasks (Celery + Redis)
- **Tasks**:
  - Send emails (order confirmations, password resets, payment confirmations)
  - Generate invoices (PDF)
  - Send payment confirmations
  - Send notifications
  - Compute recommendations periodically
- **Queue**: Redis
- **Endpoints**: None (background jobs)

**Example**:
```python
from celery import shared_task

@shared_task
def send_order_confirmation_email(order_id):
    order = Order.objects.get(id=order_id)
    # Generate invoice PDF
    # Send email with invoice attachment
```

### 10. Admin Analytics Dashboard
- **Models**: None (computed on-the-fly or cached in Redis)
- **Endpoints**:
  - `GET /api/admin/dashboard/` - Overview stats
  - `GET /api/admin/analytics/revenue/` - Revenue by period/gateway
  - `GET /api/admin/analytics/downloads/` - Download analytics
  - `GET /api/admin/analytics/conversion/` - Preview-to-purchase rates
  - `GET /api/admin/analytics/bestsellers/` - Top books/authors
  - `GET /api/admin/analytics/customers/` - Customer growth
  - `GET /api/admin/analytics/inventory/` - Stock levels
  - `GET /api/admin/analytics/author-earnings/` - Author payouts

## Environment Variables

```bash
# Django
DEBUG=False
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=localhost,127.0.0.1,yourdomain.com

# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://user:password@host:port/dbname

# Redis (Celery)
REDIS_URL=redis://localhost:6379/0

# Email
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=noreply@bookverse.app

# File Storage (S3 or Cloudinary)
USE_S3=True
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_STORAGE_BUCKET_NAME=bookverse-books
AWS_S3_REGION_NAME=us-east-1

# Payment Gateways
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

PAYPAL_CLIENT_ID=your-client-id
PAYPAL_CLIENT_SECRET=your-secret

FLUTTERWAVE_SECRET_KEY=flw_test_...
FLUTTERWAVE_WEBHOOK_SECRET=...

PAYSTACK_SECRET_KEY=sk_live_...
PAYSTACK_WEBHOOK_SECRET=...

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

## Installation Steps

1. **Create Virtual Environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Database**
   ```bash
   python manage.py migrate
   ```

4. **Create Superuser**
   ```bash
   python manage.py createsuperuser
   ```

5. **Run Development Server**
   ```bash
   python manage.py runserver
   ```

6. **Start Celery Worker** (in another terminal)
   ```bash
   celery -A config worker -l info
   ```

## Frontend Connection

The Next.js frontend connects to this Django backend via:

1. **API Base URL**: Set via `NEXT_PUBLIC_API_URL` environment variable
   - Local development: `http://localhost:8000/api`
   - Production: `https://api.yourdomain.com/api`

2. **Authentication**: Cookies are automatically sent with requests (`withCredentials: true`)

3. **CSRF Protection**: Django's CSRF token is automatically handled

## Testing the APIs

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepass123",
    "password_confirm": "securepass123",
    "first_name": "John",
    "last_name": "Doe"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "user@example.com",
    "password": "securepass123"
  }'

# Get Books
curl -X GET "http://localhost:8000/api/books/?page=1" \
  -b cookies.txt
```

## Deployment

### Using Gunicorn + Nginx
```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

### Using Django on Vercel (Not Recommended for This Setup)
- Django is best deployed on traditional servers (VPS, Heroku, AWS EC2)
- Use separate frontend on Vercel + backend on your server

### Recommended Hosting
- **Backend**: Railway, Heroku, AWS EC2, DigitalOcean, Render
- **Database**: Neon (PostgreSQL), AWS RDS
- **Redis**: Upstash, AWS ElastiCache
- **File Storage**: AWS S3, Cloudinary
- **Email**: SendGrid, AWS SES, Gmail

## Next Steps

1. Clone or fork this specification
2. Implement the Django apps following the structure above
3. Connect the frontend to your backend via `NEXT_PUBLIC_API_URL`
4. Test the authentication flow first
5. Then implement book management, shopping, payments in sequence
6. Deploy both services and monitor in production

For questions or issues, refer to the v0 plan document (grand-guide.md) in the root directory.
