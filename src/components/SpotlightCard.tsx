import { useRef, type ReactNode, type CSSProperties, type MouseEvent } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

/**
 * Glass card that tracks pointer coordinates in CSS custom properties
 * (--mouse-x, --mouse-y) to render an interactive radial spotlight.
 */
const SpotlightCard = ({ children, className = '', style, onClick }: SpotlightCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`glass-card ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
