'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BookCard } from '@/components/BookCard';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/client';
import { Book, SearchFilters } from '@/lib/api/types';
import { Search, Filter } from 'lucide-react';

export default function BrowsePage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const data = await api.getBooks(filters);
        setBooks(data.results || []);
      } catch (error) {
        console.error('Failed to fetch books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, query: searchQuery, page: 1 });
  };

  const handleAddToCart = (bookId: number) => {
    // TODO: Implement add to cart
    console.log('Adding book to cart:', bookId);
  };

  const handleAddToWishlist = (bookId: number) => {
    // TODO: Implement add to wishlist
    console.log('Adding book to wishlist:', bookId);
  };

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Search Bar */}
      <div className="border-b border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books by title, author, ISBN..."
                className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button type="submit" className="bg-primary hover:bg-primary-dark text-primary-foreground">
              Search
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="border-border hover:bg-muted"
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </form>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-card border border-card-border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* Price Filter */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Min Price
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    onChange={(e) =>
                      setFilters({ ...filters, min_price: e.target.value ? parseInt(e.target.value) : undefined })
                    }
                    className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Max Price
                  </label>
                  <input
                    type="number"
                    placeholder="10000"
                    onChange={(e) =>
                      setFilters({ ...filters, max_price: e.target.value ? parseInt(e.target.value) : undefined })
                    }
                    className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Language Filter */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Language
                  </label>
                  <select
                    onChange={(e) =>
                      setFilters({ ...filters, language: e.target.value || undefined })
                    }
                    className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">All Languages</option>
                    <option value="en">English</option>
                    <option value="sw">Swahili</option>
                    <option value="fr">French</option>
                  </select>
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Min Rating
                  </label>
                  <select
                    onChange={(e) =>
                      setFilters({ ...filters, min_rating: e.target.value ? parseFloat(e.target.value) : undefined })
                    }
                    className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Any Rating</option>
                    <option value="3">3 Stars & Up</option>
                    <option value="4">4 Stars & Up</option>
                    <option value="4.5">4.5 Stars & Up</option>
                  </select>
                </div>

                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sort By
                  </label>
                  <select
                    onChange={(e) =>
                      setFilters({ ...filters, sort_by: e.target.value as any })
                    }
                    className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="newest">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>

              <Button
                variant="ghost"
                onClick={() => setFilters({})}
                className="mt-4 text-sm"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Books Grid */}
      <section className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                {searchQuery ? `Results for "${searchQuery}"` : 'All Books'}
              </h2>
              <p className="text-muted-foreground">
                {books.length} {books.length === 1 ? 'book' : 'books'} found
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}
