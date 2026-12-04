import { Zap, Box, BarChart3, Shield } from 'lucide-react';
import FeatureCard from './FeatureCard';

const features = [
  {
    icon: Zap,
    title: 'Lightning-fast checkout',
    description:
      'Process transactions in seconds with an intuitive interface designed for speed.',
  },
  {
    icon: Box,
    title: 'Smart inventory tracking',
    description:
      'Real-time stock updates, low-stock alerts, and category management built in.',
  },
  {
    icon: BarChart3,
    title: 'Detailed analytics',
    description:
      'Track sales, revenue, and customer insights to make data-driven decisions.',
  },
  {
    icon: Shield,
    title: 'Secure payments',
    description:
      'Cash and card payment flows with receipt printing and order confirmation.',
  },
];

export default function LandingFeatures() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-heading mb-3">
          Built for modern businesses
        </h2>
        <p className="text-body text-lg">
          Powerful features to streamline your daily operations
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
