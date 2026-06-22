import type { Metadata } from 'next';
import ProviderDashboardInteractive from './components/ProviderDashboardInteractive';

export const metadata: Metadata = {
  title: 'Provider Dashboard - TiffinHub India',
  description: 'Comprehensive business management dashboard for tiffin service providers with menu management, order tracking, earnings analytics, and customer feedback tools.',
};

export default function ProviderDashboardPage() {
  return (
    <main>
      <ProviderDashboardInteractive />
    </main>
  );
}