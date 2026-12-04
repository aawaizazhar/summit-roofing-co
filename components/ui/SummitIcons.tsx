import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Clock,
  Copy,
  FileText,
  Image as ImageIcon,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  Umbrella,
  X,
} from 'lucide-react';

export function IconArrow({ className = '' }: { className?: string }) {
  return <ArrowRight className={`icon ${className}`} aria-hidden="true" />;
}

export function IconArrowUr({ className = '' }: { className?: string }) {
  return <ArrowUpRight className={`icon ${className}`} aria-hidden="true" />;
}

export function IconArrowUp({ className = '' }: { className?: string }) {
  return <ArrowUp className={`icon ${className}`} aria-hidden="true" />;
}

export function IconArrowDown({ className = '' }: { className?: string }) {
  return <ArrowDown className={`icon ${className}`} aria-hidden="true" />;
}

export function IconPlus({ className = '' }: { className?: string }) {
  return <Plus className={`icon ${className}`} aria-hidden="true" />;
}

export function IconX({ className = '' }: { className?: string }) {
  return <X className={`icon ${className}`} aria-hidden="true" />;
}

export function IconPhone({ className = '' }: { className?: string }) {
  return <Phone className={`icon ${className}`} aria-hidden="true" />;
}

export function IconCheck({ className = '' }: { className?: string }) {
  return <Check className={`icon ${className}`} aria-hidden="true" />;
}

export function IconPin({ className = '' }: { className?: string }) {
  return <MapPin className={`icon ${className}`} aria-hidden="true" />;
}

export function IconClock({ className = '' }: { className?: string }) {
  return <Clock className={`icon ${className}`} aria-hidden="true" />;
}

export function IconMail({ className = '' }: { className?: string }) {
  return <Mail className={`icon ${className}`} aria-hidden="true" />;
}

export function IconCopy({ className = '' }: { className?: string }) {
  return <Copy className={`icon ${className}`} aria-hidden="true" />;
}

export function IconImage({ className = '' }: { className?: string }) {
  return <ImageIcon className={`icon ${className}`} aria-hidden="true" />;
}

export function IconAlert({ className = '' }: { className?: string }) {
  return <AlertTriangle className={`icon ${className}`} aria-hidden="true" />;
}

export function IconShield({ className = '' }: { className?: string }) {
  return <ShieldCheck className={`icon ${className}`} aria-hidden="true" />;
}

export function IconUmbrella({ className = '' }: { className?: string }) {
  return <Umbrella className={`icon ${className}`} aria-hidden="true" />;
}

export function IconCert({ className = '' }: { className?: string }) {
  return <Award className={`icon ${className}`} aria-hidden="true" />;
}

export function IconStar({ className = '' }: { className?: string }) {
  return <Star className={`icon ${className}`} aria-hidden="true" />;
}

export function IconDoc({ className = '' }: { className?: string }) {
  return <FileText className={`icon ${className}`} aria-hidden="true" />;
}

export function SummitLogoMark({
  className = 'logo-mark',
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  const copper = inverse ? '#DC8252' : '#99441D';
  const verdigris = inverse ? '#72C2B2' : '#226154';

  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
      {/* 4:12 roof pitch (rise 10 over half-span 18 => ~18.4deg) */}
      <path
        d="M4 30 L22 18 L40 30"
        stroke={copper}
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="square"
      />
      <path d="M22 18 V7" stroke={verdigris} strokeWidth="2.2" />
      <path d="M4 37 H40" stroke="currentColor" strokeWidth="1.6" opacity="0.35" />
    </svg>
  );
}

export function NotchMark() {
  return (
    <svg viewBox="0 0 18 9" aria-hidden="true">
      <path d="M1 8 L9 2 L17 8" />
    </svg>
  );
}

export function ChalkDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className="chalk-divider is-animated" aria-hidden="true">
      <svg
        className="chalk-line"
        viewBox="0 0 1200 14"
        preserveAspectRatio="none"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        {/* Horizontal chalk snap with 4:12 pitched gable tick */}
        <path d="M0 10 H570 L588 4 L606 10 H1200" />
      </svg>
    </div>
  );
}
