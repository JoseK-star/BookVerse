/**
 * Core API Types for BookVerse
 * These types align with Django REST Framework responses
 */

// User & Authentication
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar?: string;
  is_active: boolean;
  date_joined: string;
  profile?: UserProfile;
}

export interface UserProfile {
  id: number;
  user_id: number;
  bio?: string;
  country?: string;
  phone?: string;
  date_of_birth?: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  new_password: string;
}

// Books
export interface Author {
  id: number;
  name: string;
  bio?: string;
  image?: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Book {
  id: number;
  title: string;
  description: string;
  isbn?: string;
  author: Author;
  genres: Genre[];
  cover_image: string;
  price: number;
  currency: string;
  publication_date: string;
  pages?: number;
  language?: string;
  publisher?: string;
  rating: number;
  review_count: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface BookDetail extends Book {
  table_of_contents?: string;
  preview_pages?: number;
  digital_format?: string[];
  publisher_info?: string;
}

export interface BookReview {
  id: number;
  book_id: number;
  user: User;
  title: string;
  content: string;
  rating: number;
  created_at: string;
  updated_at: string;
  helpful_count: number;
}

export interface BookRating {
  id: number;
  book_id: number;
  user_id: number;
  rating: number;
  created_at: string;
}

// Search & Filtering
export interface SearchFilters {
  query?: string;
  author?: string;
  isbn?: string;
  publisher?: string;
  category?: string;
  language?: string;
  year?: number;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  genres?: number[];
  sort_by?: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
  page?: number;
  page_size?: number;
}

export interface SearchResults {
  count: number;
  next?: string;
  previous?: string;
  results: Book[];
}

// Shopping Cart
export interface CartItem {
  id: number;
  cart_id: number;
  book_id: number;
  book: Book;
  quantity: number;
  added_at: string;
}

export interface Cart {
  id: number;
  user_id: number;
  items: CartItem[];
  total_price: number;
  item_count: number;
  created_at: string;
  updated_at: string;
}

// Wishlist
export interface Wishlist {
  id: number;
  user_id: number;
  book_id: number;
  book: Book;
  added_at: string;
}

// Orders
export interface OrderItem {
  id: number;
  order_id: number;
  book_id: number;
  book: Book;
  price_at_purchase: number;
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  order_number: string;
  items: OrderItem[];
  total_amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  payment_method?: string;
  shipping_address?: string;
  created_at: string;
  updated_at: string;
}

// Payments
export interface PaymentGateway {
  id: number;
  name: 'stripe' | 'paypal' | 'flutterwave' | 'paystack';
  is_active: boolean;
  supported_currencies: string[];
}

export interface PaymentIntent {
  id: string;
  order_id: number;
  amount: number;
  currency: string;
  gateway: string;
  status: 'created' | 'processing' | 'succeeded' | 'failed' | 'cancelled';
  created_at: string;
  expires_at: string;
  client_secret?: string;
}

export interface PaymentInitRequest {
  order_id: number;
  gateway: 'stripe' | 'paypal' | 'flutterwave' | 'paystack';
  currency?: string;
}

// Digital Books
export interface DigitalBook {
  id: number;
  book_id: number;
  file_format: 'pdf' | 'epub' | 'mobi';
  file_size: number;
  license_type: 'single' | 'family' | 'institutional';
  drm_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface License {
  id: number;
  digital_book_id: number;
  user_id: number;
  order_id: number;
  license_key: string;
  expires_at?: string;
  max_downloads: number;
  downloads_used: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DownloadLink {
  url: string;
  expires_in_seconds: number;
  expires_at: string;
}

// Preview Reader
export interface BookPreview {
  id: number;
  book_id: number;
  preview_pages: number;
  content_url: string;
  watermarked: boolean;
  created_at: string;
}

export interface PreviewProgress {
  id: number;
  book_id: number;
  last_page_read: number;
  progress_percentage: number;
  last_accessed_at: string;
}

// Recommendations
export interface BookRecommendation {
  book: Book;
  recommendation_type: 'similar' | 'bought_together' | 'personalized' | 'continue_reading';
  score: number;
  reason?: string;
}

// Admin Analytics
export interface AnalyticsOverview {
  total_revenue: number;
  total_downloads: number;
  active_users: number;
  total_orders: number;
  revenue_this_month: number;
  orders_this_month: number;
}

export interface RevenueAnalytics {
  total: number;
  by_period: Array<{
    period: string;
    amount: number;
  }>;
  by_gateway: Array<{
    gateway: string;
    amount: number;
    count: number;
  }>;
}

export interface ConversionAnalytics {
  preview_views: number;
  preview_to_purchase: number;
  conversion_rate: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next?: string;
  previous?: string;
  results: T[];
}
