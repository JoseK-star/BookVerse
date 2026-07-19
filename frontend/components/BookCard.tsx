'use client';

import { Book } from '@/lib/api/types';
import Link from 'next/link';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState } from 'react';

interface BookCardProps {
  book: Book;
  onAddToCart?: (bookId: number) => void;
  onAddToWishlist?: (bookId: number) => void;
}

export function BookCard({ book, onAddToCart, onAddToWishlist }: BookCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async () => {
    if (!onAddToCart) return;
    setIsAddingToCart(true);
    try {
      onAddToCart(book.id);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleToggleWishlist = async () => {
    if (!onAddToWishlist) return;
    setIsWishlisted(!isWishlisted);
    onAddToWishlist(book.id);
  };

  return (
    <div className="group bg-card border border-card-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Book Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={book.cover_image}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Wishlist Button Overlay */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-2 right-2 p-2 bg-background/80 backdrop-blur hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Featured Badge */}
        {book.is_featured && (
          <div className="absolute top-2 left-2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Author */}
        <p className="text-xs text-muted-foreground mb-1">
          {book.author.name}
        </p>

        {/* Title */}
        <Link href={`/books/${book.id}`}>
          <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors mb-2">
            {book.title}
          </h3>
        </Link>

        {/* Rating & Reviews */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(book.rating)
                    ? 'fill-primary text-primary'
                    : 'text-muted'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({book.review_count})
          </span>
        </div>

        {/* Description - Truncated */}
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-grow">
          {book.description}
        </p>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {book.genres.slice(0, 2).map((genre) => (
            <span
              key={genre.id}
              className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded"
            >
              {genre.name}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-3" />

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-primary">
            {book.currency === 'KES' ? 'KES' : '$'}
            {book.price.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>

          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="bg-primary hover:bg-primary-dark text-primary-foreground"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
