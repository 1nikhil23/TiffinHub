import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CustomerDashboardInteractive from './components/CustomerDashboardInteractive';

export const metadata: Metadata = {
  title: 'Customer Dashboard - TiffinHub India',
  description: 'Manage your tiffin subscriptions, track orders, view favorite providers, and access personalized meal recommendations in your customer dashboard.',
};

export default function CustomerDashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <CustomerDashboardInteractive />
      </div>
    </main>
  );
}