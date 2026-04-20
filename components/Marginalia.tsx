import type { CSSProperties } from "react";

interface MarginaliaProps {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Marginalia({ children, className = "", style }: MarginaliaProps) {
  return <aside className={`marginalia ${className}`} style={style}>{children}</aside>;
}
