import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import LiveOrderTrackingInteractive from './components/LiveOrderTrackingInteractive';

export const metadata: Metadata = {
  title: 'Live Order Tracking - TiffinHub India',
  description: 'Track your tiffin order in real-time from kitchen to doorstep with live delivery partner updates and interactive map tracking.',
};

export default function LiveOrderTrackingPage() {
  return (
    <>
      <Header />
      <LiveOrderTrackingInteractive />
    </>
  );
}