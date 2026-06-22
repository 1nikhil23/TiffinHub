import type { Metadata } from 'next';
import LocationServicesHubInteractive from './components/LocationServicesHubInteractive';

export const metadata: Metadata = {
  title: 'Location Services Hub - TiffinHub India | Regional Services Discovery',
  description: 'Discover location-based tiffin services and hotel accommodations in Gonda and across India. Find authentic regional cuisines and trusted local providers near you.',
};

export default function LocationServicesHub() {
  return <LocationServicesHubInteractive />;
}