'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/client';
import { BookDetail, BookReview } from '@/lib/api/types';
import { Star, Heart, ShoppingCart, Eye, BookOpen, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function BookDetailPage() {
  const { id } = useParams() as { id: string };
  const [book, setBook] = useState<BookDetail | null>(null);
  const [reviews, setReviews] = useState<BookReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'preview'>('overview');

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const bookData = await api.getBookDetail(parseInt(id));
        setBook(bookData);

        const reviewsData = await api.getBookReviews(parseInt(id));
        setReviews(reviewsData.results || []);
      } catch (error) {
        console.error('Failed to fetch book:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading book details...</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!book) {
    return (
      <main className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Book not found.</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <Link href="/browse" className="hover:text-foreground">Browse</Link>
          <span>/</span>
          <span>{book.title}</span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Book Cover */}
          <div className="md:col-span-1">
            <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-6">
              {/* Book cover image */}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-primary hover:bg-primary-dark text-primary-foreground flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </Button>

              <Button
                variant="outline"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-full border-border hover:bg-muted flex items-center justify-center gap-2"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </Button>

              <Button
                variant="outline"
                className="w-full border-border hover:bg-muted flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Read Preview
              </Button>
            </div>

            {/* Book Info Card */}
            <div className="mt-8 bg-card border border-card-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-4">Book Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">ISBN</p>
                  <p className="text-foreground font-mono">{book.isbn || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Pages</p>
                  <p className="text-foreground">{book.pages || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Language</p>
                  <p className="text-foreground">{book.language || 'English'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Publisher</p>
                  <p className="text-foreground">{book.publisher || 'N/A'}</p>
                </div>
                <div className="flex items-center space-x-2 pt-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <p className="text-muted-foreground text-xs">
                    Published {new Date(book.publication_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="md:col-span-2">
            {/* Title & Author */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-foreground mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">by {book.author.name}</p>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(book.rating)
                          ? 'fill-primary text-primary'
                          : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {book.rating.toFixed(1)} ({book.review_count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="text-3xl font-bold text-primary mb-4">
                {book.currency === 'KES' ? 'KES' : '$'}{book.price.toLocaleString()}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {book.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-border mb-6">
              <div className="flex space-x-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-3 font-medium transition ${
                    activeTab === 'overview'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`pb-3 font-medium transition flex items-center gap-2 ${
                    activeTab === 'preview'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-3 font-medium transition ${
                    activeTab === 'reviews'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Reviews ({book.review_count})
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-3">About This Book</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {book.description}
                  </p>
                </div>

                {book.table_of_contents && (
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-3">Table of Contents</h2>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {book.table_of_contents}
                    </p>
                  </div>
                )}

                <div className="bg-secondary/50 border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Digital Formats Available
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {book.digital_format?.map((format) => (
                      <span
                        key={format}
                        className="px-3 py-2 bg-card border border-card-border rounded text-sm text-foreground"
                      >
                        {format.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="bg-card border border-card-border rounded-lg p-12 text-center">
                <Eye className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Preview Available
                </h3>
                <p className="text-muted-foreground mb-6">
                  Read the first {book.preview_pages || 10} pages for free to see if you like the book.
                </p>
                <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                  Read Preview
                </Button>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No reviews yet. Be the first to review this book!
                  </p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-foreground">
                            {review.user.first_name} {review.user.last_name}
                          </p>
                          <div className="flex items-center space-x-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating
                                    ? 'fill-primary text-primary'
                                    : 'text-muted'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">
                        {review.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {review.content}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
