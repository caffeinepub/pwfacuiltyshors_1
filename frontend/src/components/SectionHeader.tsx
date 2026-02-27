import { LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  icon: LucideIcon;
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}

export default function SectionHeader({ icon: Icon, badge, title, titleHighlight, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 bg-amber/10 border border-amber/20 rounded-full px-4 py-1.5 mb-4">
        <Icon className="h-4 w-4 text-amber" />
        <span className="text-amber text-sm font-semibold">{badge}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
        {title}{' '}
        <span className="text-amber">{titleHighlight}</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}
