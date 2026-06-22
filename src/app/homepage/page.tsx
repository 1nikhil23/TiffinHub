import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'TiffinHub India - Ghar Jaisa Khana, Har Din | Authentic Regional Cuisines',
  description: 'Discover India\'s first unified tiffin service marketplace connecting verified home chefs with hungry customers. Fresh, authentic regional cuisines delivered daily from trusted local kitchens.',
};

export default function Homepage() {
  return <HomepageInteractive />;
}