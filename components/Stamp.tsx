interface StampProps {
  top: string;
  big: string;
  rotateDeg?: number;
  className?: string;
}

export function Stamp({ top, big, rotateDeg = 5, className = "" }: StampProps) {
  return (
    <div
      className={`stamp ${className}`}
      style={{ transform: `rotate(${rotateDeg}deg)` }}
    >
      <span className="stamp-top">{top}</span>
      <span className="stamp-big">{big}</span>
    </div>
  );
}
