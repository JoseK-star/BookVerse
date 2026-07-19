'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BookOpen, Sparkles, Shield, Users } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:py-28 max-w-7xl mx-auto w-full">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance text-foreground">
            Welcome to <span className="text-primary">BookVerse</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
            Discover thousands of digital and physical books. Preview pages, get personalized recommendations, and enjoy seamless purchasing with multiple payment options.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => router.push('/browse')}
              className="bg-primary hover:bg-primary-dark text-primary-foreground"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Browse Books
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push('/auth/register')}
              className="border-border hover:bg-muted"
            >
              Create Account
            </Button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 -z-10 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-16 bg-secondary/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Why Choose BookVerse?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="p-6 bg-card border border-card-border rounded-lg hover:border-primary/50 transition">
              <Sparkles className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">AI Recommendations</h3>
              <p className="text-sm text-muted-foreground">
                Get personalized book recommendations based on your reading habits and preferences.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-card border border-card-border rounded-lg hover:border-primary/50 transition">
              <BookOpen className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Free Previews</h3>
              <p className="text-sm text-muted-foreground">
                Read the first 5-20 pages before you buy. Make informed decisions about your purchases.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-card border border-card-border rounded-lg hover:border-primary/50 transition">
              <Shield className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">DRM Protected</h3>
              <p className="text-sm text-muted-foreground">
                Your purchased books are secure with DRM protection, watermarking, and download limits.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-card border border-card-border rounded-lg hover:border-primary/50 transition">
              <Users className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Multiple Payments</h3>
              <p className="text-sm text-muted-foreground">
                Pay with Stripe, PayPal, Flutterwave, Paystack, or M-Pesa. Flexible for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 max-w-7xl mx-auto w-full text-center">
        <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Start Reading?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of book lovers enjoying our premium collection with personalized recommendations and seamless access.
        </p>
        <Link href="/auth/register">
          <Button size="lg" className="bg-primary hover:bg-primary-dark text-primary-foreground">
            Create Free Account
          </Button>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
