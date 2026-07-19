# BookVerse - System Architecture & Design

## System Overview

BookVerse is a premium digital & physical bookstore with a modern, scalable architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERACTIONS                         │
├──────────────────┬──────────────────┬──────────────────┬────┤
│   Web Browser    │  Mobile Browser  │  API Clients     │ CLI│
│   (Vercel)       │   (Responsive)   │  (Mobile App)    │    │
└──────────────────┴──────────────────┴──────────────────┴────┘
         │                                       │
         └───────────────┬───────────────────────┘
                         │
         ┌───────────────▼─────────────────┐
         │  NEXT.JS FRONTEND (VERCEL)      │
         │  - React 19 components          │
         │  - Server-side rendering        │
         │  - Image optimization           │
         │  - Authentication flow          │
         │  - Protected routes (middleware)│
         │  - Real-time state (SWR/React) │
         └───────────────┬─────────────────┘
                         │
              HTTPS + CORS Validation
                         │
         ┌───────────────▼─────────────────┐
         │  DJANGO REST API BACKEND         │
         │  (VPS/Cloud: Railway, Render)   │
         │  - Authentication (SessionID)   │
         │  - Book management              │
         │  - Shopping cart                │
         │  - Order management             │
         │  - Payment gateway integration  │
         │  - Admin analytics              │
         │  - File management              │
         └───────────────┬─────────────────┘
                         │
         ┌───────────────┴────────┬────────────┬──────────┐
         │                        │            │          │
    ┌────▼────┐         ┌────────▼────┐   ┌───▼──┐   ┌──▼────┐
    │PostgreSQL│         │   Redis     │   │  S3  │   │Email  │
    │Database  │         │  (Cache/   │   │/Cloud│   │Service│
    │(Neon)    │         │   Queue)    │   │nary  │   │       │
    └──────────┘         └─────────────┘   └──────┘   └───────┘
         │
    ┌────▼──────────────────────────────────────────┐
    │         MICROSERVICES & INTEGRATIONS          │
    ├──────────────────────────────────────────────┤
    │ - Stripe (Card payments)                     │
    │ - PayPal (Global payments)                   │
    │ - Flutterwave (M-Pesa, AfterPay)            │
    │ - Paystack (M-Pesa, LocalTF)                │
    │ - Celery (Async tasks: emails, invoices)    │
    │ - SendGrid/AWS SES (Email delivery)         │
    │ - PDF generation (Weasyprint/ReportLab)    │
    │ - Image processing (Pillow/ImageMagick)    │
    └──────────────────────────────────────────────┘
```

## Frontend Architecture (Next.js 16)

### Core Structure

```
app/                                    # App Router (Next.js 16)
├── (auth)/
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── forgot-password/page.tsx
├── (main)/
│   ├── layout.tsx                     # Shared main layout
│   ├── page.tsx                       # Landing page
│   ├── browse/page.tsx                # Book listing with filters
│   ├── books/[id]/page.tsx            # Book detail view
│   ├── cart/page.tsx                  # Shopping cart
│   └── checkout/page.tsx              # Payment checkout
├── (protected)/
│   ├── account/page.tsx               # User profile
│   ├── library/page.tsx               # Digital library
│   ├── orders/page.tsx                # Order history
│   └── admin/page.tsx                 # Admin dashboard
├── layout.tsx                         # Root layout with AuthProvider
├── globals.css                        # Global styles & theme
└── not-found.tsx                      # 404 page

components/
├── Header.tsx                         # Navigation with auth state
├── Footer.tsx                         # Footer
├── BookCard.tsx                       # Book listing card
├── ui/                                # shadcn/ui components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── tabs.tsx
│   └── ...
└── layout/                            # Layout components
    ├── PageHeader.tsx
    ├── Breadcrumb.tsx
    └── ...

lib/
├── api/
│   ├── client.ts                      # Axios instance with interceptors
│   ├── endpoints.ts                   # Centralized endpoint definitions
│   └── types.ts                       # TypeScript interfaces
├── auth/
│   ├── context.tsx                    # Auth provider & hooks
│   ├── utils.ts                       # Auth utilities
│   └── middleware.ts                  # Protected routes
├── hooks/
│   ├── useCart.ts                     # Cart state management
│   ├── useAuth.ts                     # Authentication hook
│   ├── useFetch.ts                    # Data fetching with SWR
│   └── ...
├── utils/
│   ├── format.ts                      # Formatting utilities
│   ├── validation.ts                  # Form validation (Zod)
│   └── cn.ts                          # Class name merging
├── store/
│   ├── cart.ts                        # Cart state (React hooks/SWR)
│   ├── user.ts                        # User state
│   └── ...
└── constants.ts                       # App constants

public/
├── images/
├── icons/
└── fonts/

middleware.ts                          # Next.js middleware for protected routes

next.config.mjs                        # Next.js configuration
tailwind.config.ts                     # Tailwind CSS configuration
tsconfig.json                          # TypeScript configuration
package.json                           # Dependencies
```

### Data Flow

1. **User Interaction** → React Component
2. **Component** → State Management (useState/useContext)
3. **State Update** → API call via `useAuth()` or `useSWR()`
4. **API Client** → Axios with interceptors
5. **Request** → Django Backend (with SessionID cookie)
6. **Response** → Update component state
7. **Re-render** → Display updated UI

### Key Technologies

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Data Fetching**: SWR
- **Form Management**: React Hook Form
- **Validation**: Zod
- **State Management**: React Context + hooks
- **UI State**: React useState/useReducer
- **Authentication**: Context API + cookies
- **Deployment**: Vercel

## Backend Architecture (Django)

### Project Structure

```
config/
├── settings/
│   ├── base.py                        # Common settings
│   ├── local.py                       # Development
│   ├── production.py                  # Production
│   └── testing.py                     # Testing
├── urls.py                            # Root URL configuration
├── wsgi.py                            # WSGI application
├── asgi.py                            # ASGI for async support
└── celery.py                          # Celery configuration

apps/
├── auth/                              # User authentication & profiles
│   ├── models.py                      # CustomUser, Profile
│   ├── views.py                       # Auth endpoints
│   ├── serializers.py                 # DRF serializers
│   ├── urls.py
│   ├── permissions.py                 # Custom permissions
│   ├── signals.py                     # Django signals
│   └── tests.py
├── books/                             # Book management & search
│   ├── models.py                      # Book, Author, Genre, Review, Rating
│   ├── views.py                       # Book CRUD & search
│   ├── serializers.py                 # Book serializers
│   ├── filters.py                     # Advanced search filters
│   ├── urls.py
│   ├── permissions.py
│   ├── validators.py                  # Custom validators
│   ├── utils.py
│   └── tests.py
├── cart/                              # Shopping cart
│   ├── models.py                      # Cart, CartItem
│   ├── views.py
│   ├── serializers.py
│   ├── urls.py
│   └── permissions.py
├── orders/                            # Order management
│   ├── models.py                      # Order, OrderItem, Shipment
│   ├── views.py                       # Order CRUD
│   ├── serializers.py
│   ├── urls.py
│   ├── permissions.py
│   ├── signals.py                     # Order signals (email, invoice)
│   └── tests.py
├── payments/                          # Multi-gateway payments
│   ├── models.py                      # Payment, Transaction, PaymentGateway
│   ├── views.py                       # Payment endpoints & webhooks
│   ├── serializers.py
│   ├── urls.py
│   ├── permissions.py
│   ├── stripe_handler.py              # Stripe integration
│   ├── paypal_handler.py              # PayPal integration
│   ├── flutterwave_handler.py         # Flutterwave (M-Pesa)
│   ├── paystack_handler.py            # Paystack (M-Pesa)
│   └── tests.py
├── digital_books/                     # DRM-protected digital books
│   ├── models.py                      # DigitalBook, License, DownloadLog, SignedDownloadLink
│   ├── views.py                       # Signed URLs, access control
│   ├── serializers.py
│   ├── urls.py
│   ├── permissions.py                 # Ownership verification
│   ├── file_manager.py                # S3/Cloudinary file handling
│   ├── drm_handler.py                 # Watermarking, download limits
│   ├── preview_handler.py             # Preview page generation
│   └── tests.py
├── preview/                           # Preview reader
│   ├── models.py                      # PreviewProgress
│   ├── views.py                       # Reader endpoints
│   ├── serializers.py
│   ├── urls.py
│   ├── permissions.py
│   └── tests.py
├── recommendations/                   # AI recommendation engine
│   ├── models.py                      # BookRecommendation, UserPreference
│   ├── views.py                       # Recommendation endpoints
│   ├── serializers.py
│   ├── urls.py
│   ├── ai_engine.py                   # Recommendation algorithms
│   ├── tasks.py                       # Celery tasks
│   └── tests.py
├── notifications/                     # Email & notifications
│   ├── models.py                      # Notification
│   ├── views.py
│   ├── serializers.py
│   ├── urls.py
│   ├── tasks.py                       # Celery email tasks
│   ├── email_templates/
│   │   ├── order_confirmation.html
│   │   ├── payment_confirmation.html
│   │   ├── invoice.html
│   │   └── password_reset.html
│   └── permissions.py
└── admin_panel/                       # Admin analytics & dashboard
    ├── models.py
    ├── views.py                       # Analytics endpoints
    ├── serializers.py
    ├── urls.py
    ├── analytics.py                   # Analytics calculations
    ├── permissions.py
    └── tests.py

tests/                                 # Test suite
├── conftest.py                        # Pytest fixtures
├── test_auth.py
├── test_books.py
├── test_payments.py
└── ...

utils/                                 # Shared utilities
├── email.py                           # Email utilities
├── file_upload.py                     # File upload helpers
├── watermark.py                       # PDF watermarking
└── ...

static/                                # Static files (CSS, JS, images)
media/                                 # User uploaded files (temporary)
requirements.txt                       # Python dependencies
.env                                   # Environment variables
manage.py                              # Django management script
```

### Key Models

```python
# User Model (Django user + extended profile)
class User(AbstractUser):
    email = EmailField(unique=True)
    phone_number = CharField(max_length=20)
    profile_picture = ImageField()
    bio = TextField()

# Book Model (Core product)
class Book(TimeStampedModel):
    title, author (FK), isbn, publisher
    description, cover_image, price, currency
    pages, language, publication_date
    rating (FloatField), review_count
    is_featured, is_available
    genres (M2M), digital_format (JSONField)
    table_of_contents, preview_pages

# Order Model (Purchase record)
class Order(TimeStampedModel):
    user (FK), items (M2M through OrderItem)
    total_amount, currency
    status (CHOICES), payment_status
    shipping_address (TextField)
    tracking_number

# Payment Model (Payment record)
class Payment(TimeStampedModel):
    order (FK), amount, currency
    payment_method (CHOICES: stripe, paypal, flutterwave, paystack)
    status (CHOICES)
    transaction_id (unique)
    webhook_data (JSONField)

# DigitalBook Model (File delivery with DRM)
class DigitalBook(TimeStampedModel):
    book (FK), file_url (S3/Cloudinary)
    file_format (CHOICES: pdf, epub, mobi)
    file_size, pages
    is_watermarked, watermark_template

# License Model (Ownership & access control)
class License(TimeStampedModel):
    user (FK), digital_book (FK)
    max_downloads, downloads_used
    first_accessed, last_accessed
    is_active, expires_at
```

### API Request/Response Flow

```
1. Frontend sends request:
   POST /api/auth/login/
   Content-Type: application/json
   {
     "email": "user@example.com",
     "password": "password123"
   }

2. Django processes:
   - Validate input with serializer
   - Check credentials against database
   - Create session on success
   - Return SessionID in Set-Cookie header

3. Frontend receives:
   Set-Cookie: sessionid=abc123def456; Path=/; HttpOnly; Secure
   {
     "user": {
       "id": 1,
       "email": "user@example.com",
       "first_name": "John",
       "profile_picture": "https://..."
     }
   }

4. Browser automatically:
   - Stores SessionID cookie
   - Sends with all subsequent requests (credentials: 'include')

5. Backend verifies:
   - Extract SessionID from cookie
   - Look up session in Redis
   - Load user from session
   - Attach to request.user
   - Allow or deny access based on permissions
```

## Database Schema (PostgreSQL)

### Core Tables

```sql
-- Users
users (id, email, password_hash, first_name, last_name, phone, created_at, updated_at)

-- Books
books (id, title, author_id, isbn, publisher, description, cover_image_url, 
       price, currency, pages, language, publication_date, rating, review_count, 
       is_featured, created_at, updated_at)

-- Authors
authors (id, name, bio, image_url)

-- Genres
genres (id, name, description)
book_genres (book_id, genre_id)  -- M2M

-- Reviews & Ratings
reviews (id, book_id, user_id, rating, title, content, helpful_count, created_at)

-- Shopping
carts (id, user_id, created_at, updated_at)
cart_items (id, cart_id, book_id, quantity)

wishlist (id, user_id, created_at)
wishlist_items (id, wishlist_id, book_id)

-- Orders
orders (id, user_id, total_amount, currency, status, payment_status, created_at)
order_items (id, order_id, book_id, price)

-- Payments (Multi-gateway)
payments (id, order_id, amount, currency, payment_method, status, 
          transaction_id, webhook_data, created_at)

-- Digital Books
digital_books (id, book_id, file_url, file_format, pages, is_watermarked)

-- Licenses (DRM)
licenses (id, user_id, digital_book_id, max_downloads, downloads_used, 
          first_accessed, last_accessed, is_active, expires_at)

download_logs (id, user_id, digital_book_id, download_link, ip_address, created_at)

-- Admin
analytics (id, date, total_revenue, download_count, user_count)
```

## Caching Strategy

### Redis Caching
```
# Session storage
session:{sessionid} → {user_data, permissions}  # 30 days

# User data
user:{user_id} → {profile_data}  # 1 hour

# Book data
book:{book_id} → {book_data}  # 24 hours
books:featured → [featured_books]  # 24 hours
books:bestsellers → [bestsellers]  # 24 hours

# Search results
search:{query}:{filters} → [results]  # 1 hour

# Recommendations
recommendations:{user_id} → [recommended_books]  # 24 hours

# Rate limiting
rate_limit:{user_id}:{endpoint} → {count}  # 1 minute
```

## Async Tasks (Celery)

```python
@periodic_task(run_every=crontab(hour='*/1'))  # Every hour
def send_abandoned_cart_emails():
    # Find carts inactive for 24 hours
    # Send reminder emails

@shared_task
def send_order_confirmation(order_id):
    # Generate invoice PDF
    # Send email with attachment

@shared_task
def process_payment_webhook(payment_id):
    # Verify webhook signature
    # Update payment status
    # Mark order as completed
    # Trigger file delivery

@periodic_task(run_every=crontab(hour=0, minute=0))  # Daily at midnight
def compute_recommendations():
    # Calculate similar books
    # Generate personalized recommendations
    # Cache in Redis

@shared_task
def generate_watermarked_pdf(book_id, user_id):
    # Download original PDF from S3
    # Add user watermark
    # Upload to temporary CDN
    # Delete original after 1 week
```

## Security Architecture

### Authentication & Authorization
- SessionID stored in HttpOnly Secure cookies (XSS-protected)
- Django CSRF middleware for POST/PUT/DELETE
- Role-based access control (user, admin, author)
- Password hashing with PBKDF2/Argon2

### Payment Security
- PCI-DSS compliance (never store card details)
- Webhook signature verification
- Idempotent payment endpoints
- Transaction logging with audit trail

### File Security
- Signed URLs (1-hour expiration)
- IP whitelisting for download links
- User-agent validation
- Download rate limiting

### API Security
- CORS validation (frontend domain only)
- Rate limiting per IP/user
- Input validation with Zod schemas
- SQL injection protection (ORM queries)
- HTTPS only in production
- Security headers (CSP, X-Frame-Options, etc.)

## Deployment Strategy

### Frontend (Vercel)
```
GitHub → Push → Vercel → Build → Deploy
         ↓
    Next.js build
    ✓ Server-side rendering
    ✓ Image optimization
    ✓ Code splitting
    ✓ API routes (if needed)
```

### Backend (VPS/Cloud)
```
GitHub → Push → CI/CD → Test → Deploy
         ↓
    pytest + coverage
    ✓ All tests pass
    ✓ Coverage > 80%
         ↓
    docker build → push → ECR/DockerHub
         ↓
    SSH to server → docker pull → docker run
         ↓
    Nginx reverse proxy → Gunicorn → Django
         ↓
    PostgreSQL (Neon)
    Redis (Upstash)
    S3/Cloudinary (File storage)
```

## Monitoring & Analytics

### Frontend
- Vercel Analytics (Core Web Vitals)
- Sentry error tracking
- LogRocket session replay

### Backend
- New Relic APM (performance monitoring)
- CloudWatch logs (AWS)
- Sentry error tracking
- Custom analytics dashboard

### Data
- Revenue by gateway, period, category
- Download trends and usage
- Preview-to-purchase conversion rates
- Customer acquisition cost
- Top books, authors, genres

## Performance Optimization

### Frontend
- Code splitting with dynamic imports
- Image optimization (next/image)
- CSS minification via Tailwind
- JavaScript minification via Turbopack
- HTTP caching with service workers
- CDN for static assets (Vercel edge)

### Backend
- Database indexing on frequently queried fields
- Redis caching for hot data
- Query optimization (select_related, prefetch_related)
- Pagination for large result sets
- Async tasks to prevent blocking
- Connection pooling with PgBouncer

## Scalability Roadmap

### Phase 1 (Current)
- Single PostgreSQL instance
- Single Redis instance
- Monolithic Django backend
- Horizontal scaling via load balancer

### Phase 2 (Future)
- Read replicas for PostgreSQL
- Sharded Redis clusters
- Microservices split (auth, books, payments, notifications)
- GraphQL API layer
- WebSocket support for real-time features

### Phase 3 (Future)
- Elasticsearch for full-text search
- ElastiCache for distributed caching
- Message queues (RabbitMQ) for async tasks
- CDN for digital books (CloudFront)
- Multi-region deployment

## Compliance & Legal

- GDPR: Data export, deletion, privacy policy
- PCI-DSS: Payment security compliance
- COPPA: Child protection (if applicable)
- CCPA: California privacy rights
- DMCA: Copyright protection for digital books

---

**Architecture last updated**: 2026-07-10
**Status**: Production-ready for Phase 1-3 (frontend complete, backend implementation)
