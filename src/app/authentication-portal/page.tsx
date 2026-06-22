import type { Metadata } from 'next';
import AuthenticationPortalInteractive from './components/AuthenticationPortalInteractive';

export const metadata: Metadata = {
  title: 'Authentication Portal - TiffinHub India | Secure Login & Registration',
  description: 'Secure authentication portal for customers and tiffin providers. Login or register to access personalized tiffin services and provider dashboard features.',
};

export default function AuthenticationPortal() {
  return <AuthenticationPortalInteractive />;
}