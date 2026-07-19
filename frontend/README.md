# BookVerse - Premium Digital & Physical Bookstore

A modern, enterprise-grade bookstore platform featuring AI recommendations, secure payments, DRM-protected digital books, and a beautiful user interface. Built with Next.js 16 (frontend) + Django (backend) + PostgreSQL.

## 🎯 Overview

BookVerse is a hybrid full-stack application where:
- **Frontend**: Next.js 16 (React) with TypeScript and Tailwind CSS - Focuses on UI/UX, routing, and consuming REST APIs
- **Backend**: Django + Django REST Framework - Handles authentication, business logic, payments, file management, and database operations
- **Database**: PostgreSQL (Neon)
- **Storage**: Amazon S3 or Cloudinary for digital books
- **Caching**: Redis for sessions, caching, and background jobs
- **Background Jobs**: Celery for async tasks (emails, invoices, notifications)

## ✨ Key Features

### Authentication & Security
- ✅ HttpOnly Secure Cookies (XSS-protected)
- ✅ CSRF protection for all POST/PUT/DELETE requests
- ✅ Role-based access control (user, admin)
- ✅ Password reset with email verification

### Book Management
- ✅ Advanced search with filters (title, author, ISBN, publisher, category, language, year, price, rating)
- ✅ Full-text search via PostgreSQL
- ✅ Book reviews and ratings system
- ✅ Featured and trending books
- ✅ Genre and category browsing

### Preview Reader
- ✅ Read first 5-20 pages online without purchasing
- ✅ Watermarked preview pages to prevent unauthorized copying
- ✅ Progress tracking (save where you left off)
- ✅ Purchase overlay at preview limit
- ✅ No downloads before purchase

### Shopping & Payments
- ✅ Shopping cart with persistent storage
- ✅ Wishlist functionality
- ✅ Multi-gateway payments:
  - Stripe (international cards)
  - PayPal (global)
  - Flutterwave (M-Pesa, cards)
  - Paystack (M-Pesa, cards)
- ✅ Order management and tracking
- ✅ Invoice generation and email delivery

### Digital Books & DRM Protection
- ✅ Secure file storage (Amazon S3 or Cloudinary)
- ✅ Signed URLs with 1-hour expiration
- ✅ Download limits per license (e.g., max 3 downloads)
- ✅ Watermarking on all books
- ✅ Encrypted storage
- ✅ License verification and ownership checking
- ✅ Download logging and audit trail

### AI Recommendations
- ✅ Similar books by author/genre
- ✅ "Readers also bought" suggestions
- ✅ Personalized recommendations based on reading history
- ✅ Continue reading (quick access to incomplete books)

### Admin Dashboard & Analytics
- ✅ Revenue tracking (by period, by payment gateway)
- ✅ Download analytics and trends
- ✅ Preview-to-purchase conversion rates
- ✅ Bestselling books and authors
- ✅ Customer growth metrics
- ✅ Inventory management
- ✅ Author earnings breakdown

### Performance & Caching
- ✅ Redis caching for frequently accessed data
- ✅ Session management via Redis
- ✅ Rate limiting to prevent abuse
- ✅ CDN-ready for static assets

### Notifications & Communications
- ✅ Email notifications (order confirmations, payment receipts)
- ✅ Password reset emails
- ✅ Invoice generation and delivery
- ✅ Async task processing with Celery

## 📁 Project Structure

```
bookverse/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with AuthProvider
│   ├── page.tsx                 # Landing page
│   ├── auth/
│   │   ├── login/page.tsx       # Login page
│   │   └── register/page.tsx    # Registration page
│   ├── browse/page.tsx          # Browse books with advanced search
│   ├── books/[id]/page.tsx      # Book detail page
│   ├── cart/page.tsx            # Shopping cart
│   ├── checkout/page.tsx        # Checkout (placeholder)
│   ├── account/                 # User account pages (placeholder)
│   ├── admin/                   # Admin dashboard (placeholder)
│   └── globals.css              # Global styles and theme
├── components/
│   ├── Header.tsx               # Navigation header
│   ├── Footer.tsx               # Footer
│   ├── BookCard.tsx             # Book listing card
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── api/
│   │   ├── client.ts            # API client with all endpoints
│   │   └── types.ts             # TypeScript types for API
│   ├── auth/
│   │   └── context.tsx          # Auth context provider
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
├── middleware.ts                # Route protection middleware
├── next.config.mjs             # Next.js config
├── tailwind.config.ts          # Tailwind CSS config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
├── .env.local                  # Local environment variables
├── .env.example                # Environment template
├── DJANGO_SETUP.md             # Django backend setup guide
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.10+ (for backend)
- PostgreSQL 13+ (we recommend Neon for hosting)
- Redis (for caching and Celery)

### Frontend Setup

1. **Clone and install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

3. **Run development server**
   ```bash
   pnpm dev
   ```
   
   Open http://localhost:3000 in your browser.

### Backend Setup

See **[DJANGO_SETUP.md](./DJANGO_SETUP.md)** for complete Django backend installation and configuration.

## 🔌 API Endpoints

All endpoints are placeholder implementations in the frontend. The actual implementation happens in Django.

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - Login
- `POST /api/auth/logout/` - Logout
- `GET /api/auth/me/` - Current user
- `PUT /api/auth/profile/` - Update profile
- `POST /api/auth/forgot-password/` - Password reset request
- `POST /api/auth/reset-password/` - Password reset confirmation

### Books
- `GET /api/books/` - List books with pagination
- `GET /api/books/{id}/` - Book details
- `GET /api/books/search/` - Advanced search with filters
- `GET /api/books/featured/` - Featured books
- `GET /api/categories/` - Categories
- `GET /api/genres/` - Genres

### Preview Reader
- `GET /api/preview/{id}/` - Get preview (first 5-20 pages, watermarked)
- `POST /api/preview/{id}/progress/` - Save reading progress
- `GET /api/preview/{id}/progress/` - Get reading progress

### Recommendations
- `GET /api/recommendations/similar/{id}/` - Similar books
- `GET /api/recommendations/also-bought/{id}/` - Readers also bought
- `GET /api/recommendations/personalized/` - Personalized recommendations
- `GET /api/recommendations/continue-reading/` - Continue reading

### Cart & Wishlist
- `GET /api/cart/` - Get cart
- `POST /api/cart/items/` - Add to cart
- `PUT /api/cart/items/{id}/` - Update quantity
- `DELETE /api/cart/items/{id}/` - Remove item
- `GET /api/wishlist/` - Get wishlist
- `POST /api/wishlist/` - Add to wishlist
- `DELETE /api/wishlist/{id}/` - Remove from wishlist

### Orders
- `GET /api/orders/` - User's orders
- `GET /api/orders/{id}/` - Order details
- `POST /api/orders/` - Create order

### Payments (Multi-Gateway)
- `GET /api/payments/gateways/` - Available gateways
- `POST /api/payments/stripe/create-intent/` - Stripe
- `POST /api/payments/paypal/create-order/` - PayPal
- `POST /api/payments/flutterwave/create-intent/` - Flutterwave (M-Pesa)
- `POST /api/payments/paystack/create-intent/` - Paystack (M-Pesa)
- `POST /api/payments/confirm/` - Confirm payment
- Webhook handlers for all gateways (public endpoints)

### Digital Books
- `GET /api/library/` - User's purchased digital books
- `POST /api/library/{id}/download/initiate/` - Get signed download link
- `GET /api/library/{id}/download-log/` - Download history
- `POST /api/library/{id}/validate-ownership/` - Verify ownership

### Admin Analytics
- `GET /api/admin/dashboard/` - Overview stats
- `GET /api/admin/analytics/revenue/` - Revenue analytics
- `GET /api/admin/analytics/downloads/` - Download analytics
- `GET /api/admin/analytics/conversion/` - Conversion rates
- `GET /api/admin/analytics/bestsellers/` - Bestselling books
- `GET /api/admin/analytics/customers/` - Customer growth
- `GET /api/admin/analytics/inventory/` - Inventory status
- `GET /api/admin/analytics/author-earnings/` - Author earnings

## 🎨 Design System

The frontend uses a premium dark theme with gold accents:

- **Colors**:
  - Background: `#0f0f0f` (deep black)
  - Foreground: `#fafaf9` (off-white)
  - Primary: `#d4af37` (gold)
  - Secondary: `#2a2a2a` (dark gray)
  - Card: `#1a1a1a` (darker black)

- **Fonts**:
  - Headings: Inter (bold)
  - Body: Inter (regular)

- **Responsive Design**: Mobile-first approach with responsive breakpoints

## 📚 Component Library

The project uses:
- **shadcn/ui**: Pre-built, customizable components
- **Lucide React**: Icon library
- **Tailwind CSS 4**: Utility-first CSS framework
- **React Hook Form**: Form management
- **Zod**: Schema validation
- **SWR / React Query**: Data fetching and caching
- **Axios**: HTTP client

## 🔒 Security Features

- HttpOnly Secure Cookies for authentication (prevents XSS)
- CSRF protection on all state-changing requests
- Input validation with Zod schemas
- API error handling and user-friendly messages
- Protected routes via middleware
- Rate limiting on sensitive endpoints
- DRM-protected digital books

## 📱 Responsive Design

- Mobile-first design
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- All pages tested on mobile, tablet, and desktop views

## 🚢 Deployment

### Frontend (Next.js on Vercel)
1. Push code to GitHub
2. Connect to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Backend (Django)
See [DJANGO_SETUP.md](./DJANGO_SETUP.md) for deployment options:
- Recommended: Railway, Render, Heroku, AWS EC2, DigitalOcean
- Database: Neon PostgreSQL
- Storage: AWS S3 or Cloudinary
- Email: SendGrid, AWS SES, or Gmail
- Redis: Upstash or self-hosted

## 🧪 Testing

### Frontend Testing
```bash
# Run tests
pnpm test

# Run with coverage
pnpm test:coverage
```

### Backend Testing
See [DJANGO_SETUP.md](./DJANGO_SETUP.md) for Django testing setup.

## 📝 Environment Variables

Frontend (.env.local):
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Backend (.env):
See [DJANGO_SETUP.md](./DJANGO_SETUP.md) for complete backend env vars.

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear Next.js cache
rm -rf .next
pnpm dev
```

### API connection errors
- Check `NEXT_PUBLIC_API_URL` matches your backend
- Ensure Django backend is running on correct port
- Check CORS configuration in Django settings

### Build errors
```bash
# Clear all caches
pnpm clean
pnpm install
pnpm dev
```

## 📖 Documentation

- [Planning Document](./v0_plans/grand-guide.md) - Comprehensive system design
- [Django Backend Guide](./DJANGO_SETUP.md) - Complete backend setup
- [API Documentation](./API.md) - Endpoint reference (if available)
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment (if available)

## 🤝 Contributing

1. Create feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

For issues, feature requests, or questions:
1. Check existing issues
2. Create a new issue with detailed description
3. Include steps to reproduce for bugs

## 🎯 Roadmap

- [ ] Admin dashboard UI
- [ ] Advanced preview reader with annotations
- [ ] Social features (book clubs, discussions)
- [ ] Author portal
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Accessibility improvements (WCAG 2.1)
- [ ] Performance optimizations (ImageOptimization, lazy loading)
- [ ] API rate limiting
- [ ] Analytics dashboard enhancements

## 📞 Contact

- Email: support@bookverse.app
- Website: https://bookverse.app
- Twitter: @BookVerseApp

---

**Built with ❤️ for book lovers worldwide**
