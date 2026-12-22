interface CurvedSparkleProps {
  direction?: 'right' | 'left';
  className?: string;
}

export function CurvedSparkle({ direction = 'right', className = '' }: CurvedSparkleProps) {
  const isLeft = direction === 'left';

  return (
    <svg
      width="116"
      height="66"
      viewBox="0 0 116 66"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${isLeft ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M6 52C36 60 72 48 86 24"
        stroke="#7F709B"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M93 11L95.2 16.3L100.5 18.5L95.2 20.7L93 26L90.8 20.7L85.5 18.5L90.8 16.3L93 11Z"
        stroke="#7F709B"
        strokeWidth="1"
        strokeLinejoin="round"
        className="animate-sparkle"
      />
      <path
        d="M106 1L107.3 4.2L110.5 5.5L107.3 6.8L106 10L104.7 6.8L101.5 5.5L104.7 4.2L106 1Z"
        stroke="#7F709B"
        strokeWidth="0.95"
        strokeLinejoin="round"
        className="animate-sparkle"
        style={{ animationDelay: '0.8s' }}
      />
    </svg>
  );
}
