import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import MarketplaceInteractive from './components/MarketplaceInteractive';

export const metadata: Metadata = {
  title: 'Tiffin Provider Marketplace - TiffinHub India',
  description: 'Discover verified tiffin providers with detailed profiles, kitchen certifications, and community reviews. Browse authentic regional cuisines from trusted home chefs across India.',
};

export default function TiffinProviderMarketplacePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-6">
                Discover Authentic
                <span className="text-primary block">Tiffin Providers</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Connect with verified home chefs and commercial kitchens offering traditional regional cuisines. 
                Every provider is certified for quality, hygiene, and authentic flavors that remind you of home.
              </p>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>1200+ Verified Kitchens</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>FSSAI Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>94% Customer Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Marketplace Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <MarketplaceInteractive />
          </div>
        </section>

        {/* Trust & Safety Section */}
        <section className="bg-card py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
                Your Safety, Our Priority
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every provider undergoes rigorous verification to ensure you get safe, hygienic, and delicious meals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-success" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L3 7l9 5 9-5-9-5zM3 17l9 5 9-5M3 12l9 5 9-5"/>
                  </svg>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-foreground mb-2">
                  Kitchen Verification
                </h3>
                <p className="text-muted-foreground">
                  Physical inspection of cooking facilities, hygiene standards, and food safety protocols
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-foreground mb-2">
                  FSSAI Certification
                </h3>
                <p className="text-muted-foreground">
                  All providers hold valid Food Safety and Standards Authority licenses and certifications
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-foreground mb-2">
                  Community Reviews
                </h3>
                <p className="text-muted-foreground">
                  Transparent feedback system with verified customer reviews and photo testimonials
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-poppins font-bold text-white mb-4">
              Ready to Start Your Culinary Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of satisfied customers enjoying authentic home-cooked meals daily
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/menu-subscription-hub"
                className="px-8 py-3 bg-white text-primary font-poppins font-semibold rounded-lg hover:bg-white/90 transition-colors"
              >
                Start Subscription
              </a>
              <a
                href="/provider-dashboard"
                className="px-8 py-3 border-2 border-white text-white font-poppins font-semibold rounded-lg hover:bg-white hover:text-primary transition-colors"
              >
                Become a Provider
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}