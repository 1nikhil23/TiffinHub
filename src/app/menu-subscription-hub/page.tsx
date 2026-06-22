import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import MenuSubscriptionInteractive from './components/MenuSubscriptionInteractive';

export const metadata: Metadata = {
  title: 'Menu & Subscription Hub - TiffinHub India',
  description: 'Simplify meal planning with flexible subscription options and dietary customization. Choose from daily, weekly, and monthly tiffin plans with personalized nutrition tracking.',
};

export default function MenuSubscriptionHubPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <MenuSubscriptionInteractive />
    </main>
  );
}