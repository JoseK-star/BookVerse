import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
                B
              </div>
              <span className="text-lg font-bold">BookVerse</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your premium destination for digital and physical books. Discover, read, and purchase books with ease.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Browse</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/browse" className="text-muted-foreground hover:text-foreground transition">
                  All Books
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-foreground transition">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/bestsellers" className="text-muted-foreground hover:text-foreground transition">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link href="/featured" className="text-muted-foreground hover:text-foreground transition">
                  Featured
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Account</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/auth/login" className="text-muted-foreground hover:text-foreground transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-muted-foreground hover:text-foreground transition">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/account/wishlist" className="text-muted-foreground hover:text-foreground transition">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/account/library" className="text-muted-foreground hover:text-foreground transition">
                  My Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:support@bookverse.app" className="hover:text-foreground transition">
                  support@bookverse.app
                </a>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+254 (0) 123 456 789</span>
              </div>
              <div className="flex items-start space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="text-sm text-muted-foreground">
              <p>&copy; {currentYear} BookVerse. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground md:justify-end">
              <Link href="/privacy" className="hover:text-foreground transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-foreground transition">
                Cookie Policy
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span>We accept:</span>
            <span className="px-2 py-1 bg-muted rounded">Stripe</span>
            <span className="px-2 py-1 bg-muted rounded">PayPal</span>
            <span className="px-2 py-1 bg-muted rounded">Flutterwave</span>
            <span className="px-2 py-1 bg-muted rounded">Paystack</span>
            <span className="px-2 py-1 bg-muted rounded">M-Pesa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
