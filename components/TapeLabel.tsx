interface TapeLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function TapeLabel({ children, className = "" }: TapeLabelProps) {
  return <span className={`tape-label ${className}`}>{children}</span>;
}
