import Blogs from '@/components/Blogs';
import { PageHero } from '@/components/PageHero';
import { blogs } from '@/data/content';
import { useSEO } from '@/hooks/useSEO';

export default function Perspective() {
  useSEO({
    title: '22Yards Perspective | Hospitality Insights',
    description: 'Insights from 22Yards on destination intelligence, hospitality development, investment, and long-term asset creation.',
    path: '/perspective',
    image: blogs[0]?.image,
  });

  return (
    <div className="bg-sand-100">
      <PageHero
        badge="22Yards Perspective"
        title="Ideas shaping the future of destination-led hospitality."
        subtitle="Our perspective on emerging destinations, hospitality development, investment, and what it takes to build assets that endure."
        image={blogs[0]?.image ?? '/hero-hospitality-resort-blue-hour.png'}
      />
      <Blogs />
    </div>
  );
}
