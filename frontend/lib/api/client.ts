import axios, { AxiosInstance, AxiosError } from 'axios';
import * as Types from './types';

/**
 * BookVerse API Client
 * Placeholder endpoints that connect to Django backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class BookVerseAPI {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      withCredentials: true, // Enable cookie-based auth
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add CSRF token for POST/PUT/DELETE requests
    this.client.interceptors.request.use((config) => {
      const csrfToken = this.getCsrfToken();
      if (csrfToken) {
        config.headers['X-CSRFToken'] = csrfToken;
      }
      return config;
    });
  }

  private getCsrfToken(): string | null {
    if (typeof document === 'undefined') return null;
    const name = 'csrftoken';
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === name + '=') {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }

  handleError(error: AxiosError) {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
    throw error;
  }

  // ========== Authentication Endpoints ==========

  async register(data: Types.RegisterRequest) {
    const response = await this.client.post<Types.AuthResponse>(
      '/auth/register/',
      data
    );
    return response.data;
  }

  async login(data: Types.LoginRequest) {
    const response = await this.client.post<Types.AuthResponse>(
      '/auth/login/',
      data
    );
    return response.data;
  }

  async logout() {
    const response = await this.client.post('/auth/logout/');
    return response.data;
  }

  async getCurrentUser() {
    const response = await this.client.get<Types.User>('/auth/me/');
    return response.data;
  }

  async updateProfile(data: Partial<Types.User>) {
    const response = await this.client.put<Types.User>('/auth/profile/', data);
    return response.data;
  }

  async requestPasswordReset(data: Types.PasswordResetRequest) {
    const response = await this.client.post(
      '/auth/forgot-password/',
      data
    );
    return response.data;
  }

  async resetPassword(data: Types.PasswordResetConfirm) {
    const response = await this.client.post(
      '/auth/reset-password/',
      data
    );
    return response.data;
  }

  // ========== Books Endpoints ==========

  async getBooks(filters?: Types.SearchFilters) {
    const response = await this.client.get<Types.SearchResults>(
      '/books/',
      { params: filters }
    );
    return response.data;
  }

  async getBookDetail(bookId: number) {
    const response = await this.client.get<Types.BookDetail>(
      `/books/${bookId}/`
    );
    return response.data;
  }

  async searchBooks(filters: Types.SearchFilters) {
    const response = await this.client.get<Types.SearchResults>(
      '/books/search/',
      { params: filters }
    );
    return response.data;
  }

  async getFeaturedBooks() {
    const response = await this.client.get<Types.SearchResults>(
      '/books/featured/'
    );
    return response.data;
  }

  async getTrendingBooks() {
    const response = await this.client.get<Types.SearchResults>(
      '/books/trending/'
    );
    return response.data;
  }

  async getBookReviews(bookId: number) {
    const response = await this.client.get<Types.PaginatedResponse<Types.BookReview>>(
      `/books/${bookId}/reviews/`
    );
    return response.data;
  }

  async createReview(bookId: number, review: Partial<Types.BookReview>) {
    const response = await this.client.post<Types.BookReview>(
      `/books/${bookId}/reviews/`,
      review
    );
    return response.data;
  }

  async rateBook(bookId: number, rating: number) {
    const response = await this.client.post<Types.BookRating>(
      `/books/${bookId}/ratings/`,
      { rating }
    );
    return response.data;
  }

  async getCategories() {
    const response = await this.client.get<Types.Genre[]>('/categories/');
    return response.data;
  }

  async getGenres() {
    const response = await this.client.get<Types.Genre[]>('/genres/');
    return response.data;
  }

  // ========== Preview Reader Endpoints ==========

  async getBookPreview(bookId: number) {
    const response = await this.client.get<Types.BookPreview>(
      `/preview/${bookId}/`
    );
    return response.data;
  }

  async savePreviewProgress(bookId: number, progress: Partial<Types.PreviewProgress>) {
    const response = await this.client.post<Types.PreviewProgress>(
      `/preview/${bookId}/progress/`,
      progress
    );
    return response.data;
  }

  async getPreviewProgress(bookId: number) {
    const response = await this.client.get<Types.PreviewProgress>(
      `/preview/${bookId}/progress/`
    );
    return response.data;
  }

  // ========== Recommendations Endpoints ==========

  async getSimilarBooks(bookId: number) {
    const response = await this.client.get<Types.BookRecommendation[]>(
      `/recommendations/similar/${bookId}/`
    );
    return response.data;
  }

  async getReadersBought(bookId: number) {
    const response = await this.client.get<Types.BookRecommendation[]>(
      `/recommendations/also-bought/${bookId}/`
    );
    return response.data;
  }

  async getPersonalizedRecommendations() {
    const response = await this.client.get<Types.BookRecommendation[]>(
      '/recommendations/personalized/'
    );
    return response.data;
  }

  async getContinueReading() {
    const response = await this.client.get<Types.BookRecommendation[]>(
      '/recommendations/continue-reading/'
    );
    return response.data;
  }

  // ========== Shopping Cart Endpoints ==========

  async getCart() {
    const response = await this.client.get<Types.Cart>('/cart/');
    return response.data;
  }

  async addToCart(bookId: number, quantity: number = 1) {
    const response = await this.client.post<Types.CartItem>('/cart/items/', {
      book_id: bookId,
      quantity,
    });
    return response.data;
  }

  async removeFromCart(itemId: number) {
    const response = await this.client.delete(`/cart/items/${itemId}/`);
    return response.data;
  }

  async updateCartItem(itemId: number, quantity: number) {
    const response = await this.client.put<Types.CartItem>(
      `/cart/items/${itemId}/`,
      { quantity }
    );
    return response.data;
  }

  async clearCart() {
    const response = await this.client.post('/cart/clear/');
    return response.data;
  }

  // ========== Wishlist Endpoints ==========

  async getWishlist() {
    const response = await this.client.get<Types.PaginatedResponse<Types.Wishlist>>(
      '/wishlist/'
    );
    return response.data;
  }

  async addToWishlist(bookId: number) {
    const response = await this.client.post<Types.Wishlist>(
      '/wishlist/',
      { book_id: bookId }
    );
    return response.data;
  }

  async removeFromWishlist(wishlistId: number) {
    const response = await this.client.delete(`/wishlist/${wishlistId}/`);
    return response.data;
  }

  // ========== Orders Endpoints ==========

  async getOrders() {
    const response = await this.client.get<Types.PaginatedResponse<Types.Order>>(
      '/orders/'
    );
    return response.data;
  }

  async getOrderDetail(orderId: number) {
    const response = await this.client.get<Types.Order>(`/orders/${orderId}/`);
    return response.data;
  }

  async createOrder(items: Array<{ book_id: number; quantity: number }>) {
    const response = await this.client.post<Types.Order>('/orders/', { items });
    return response.data;
  }

  // ========== Payments Endpoints ==========

  async getPaymentGateways() {
    const response = await this.client.get<Types.PaymentGateway[]>(
      '/payments/gateways/'
    );
    return response.data;
  }

  async createStripeIntent(data: Types.PaymentInitRequest) {
    const response = await this.client.post<{ client_secret: string }>(
      '/payments/stripe/create-intent/',
      data
    );
    return response.data;
  }

  async createPayPalOrder(data: Types.PaymentInitRequest) {
    const response = await this.client.post(
      '/payments/paypal/create-order/',
      data
    );
    return response.data;
  }

  async createFlutterwaveIntent(data: Types.PaymentInitRequest) {
    const response = await this.client.post(
      '/payments/flutterwave/create-intent/',
      data
    );
    return response.data;
  }

  async createPaystackIntent(data: Types.PaymentInitRequest) {
    const response = await this.client.post(
      '/payments/paystack/create-intent/',
      data
    );
    return response.data;
  }

  async confirmPayment(paymentId: string) {
    const response = await this.client.post<Types.PaymentIntent>(
      '/payments/confirm/',
      { payment_id: paymentId }
    );
    return response.data;
  }

  async getPaymentStatus(orderId: number) {
    const response = await this.client.get<Types.PaymentIntent>(
      `/payments/${orderId}/`
    );
    return response.data;
  }

  // ========== Digital Books Endpoints ==========

  async getLibrary() {
    const response = await this.client.get<Types.PaginatedResponse<Types.License>>(
      '/library/'
    );
    return response.data;
  }

  async getDownloadLink(bookId: number) {
    const response = await this.client.post<Types.DownloadLink>(
      `/library/${bookId}/download/initiate/`
    );
    return response.data;
  }

  async validateOwnership(bookId: number) {
    const response = await this.client.post(`/library/${bookId}/validate-ownership/`);
    return response.data;
  }

  async getDownloadHistory(bookId: number) {
    const response = await this.client.get(
      `/library/${bookId}/download-log/`
    );
    return response.data;
  }

  // ========== Admin Endpoints ==========

  async getAdminDashboard() {
    const response = await this.client.get<Types.AnalyticsOverview>(
      '/admin/dashboard/'
    );
    return response.data;
  }

  async getRevenueAnalytics() {
    const response = await this.client.get<Types.RevenueAnalytics>(
      '/admin/analytics/revenue/'
    );
    return response.data;
  }

  async getDownloadAnalytics() {
    const response = await this.client.get('/admin/analytics/downloads/');
    return response.data;
  }

  async getConversionAnalytics() {
    const response = await this.client.get<Types.ConversionAnalytics>(
      '/admin/analytics/conversion/'
    );
    return response.data;
  }

  async getBestsellerAnalytics() {
    const response = await this.client.get('/admin/analytics/bestsellers/');
    return response.data;
  }

  async getCustomerAnalytics() {
    const response = await this.client.get('/admin/analytics/customers/');
    return response.data;
  }

  async getInventoryAnalytics() {
    const response = await this.client.get('/admin/analytics/inventory/');
    return response.data;
  }

  async getAuthorEarningsAnalytics() {
    const response = await this.client.get('/admin/analytics/author-earnings/');
    return response.data;
  }
}

export const api = new BookVerseAPI();
export default api;
