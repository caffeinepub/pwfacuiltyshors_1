import { ArrowRight, BookOpen, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: BookOpen, label: 'Courses', value: '200+' },
  { icon: Users, label: 'Students', value: '50K+' },
  { icon: Award, label: 'Instructors', value: '30+' },
];

export default function Hero() {
  const scrollToBatches = () => {
    const el = document.querySelector('#batches');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProducts = () => {
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[600px] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1440x600.png"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/75" />
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-amber/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-amber/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber/15 border border-amber/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
            <span className="text-amber text-sm font-semibold tracking-wide">India's Premier EdTech Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Learn from the{' '}
            <span className="text-amber">Best Faculty</span>{' '}
            in India
          </h1>

          <p className="text-lg sm:text-xl text-white/75 mb-8 leading-relaxed max-w-2xl">
            Access premium study materials, expert-led batches, and comprehensive notes designed to help you crack every exam with confidence.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              onClick={scrollToBatches}
              size="lg"
              className="bg-amber hover:bg-amber-hover text-navy font-bold px-8 py-3 rounded-full shadow-amber-glow transition-all duration-300 hover:scale-105"
            >
              Explore Batches
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={scrollToProducts}
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white/10 hover:border-white/60 px-8 py-3 rounded-full transition-all duration-300"
            >
              Browse Products
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-amber" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{value}</div>
                  <div className="text-sm text-white/60">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
