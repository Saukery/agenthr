interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  hover?: boolean;
}

export function PremiumCard({ children, className = '', href, hover = false }: PremiumCardProps) {
  const classNames = `premium-card${hover ? ' premium-glow' : ''}${className ? ` ${className}` : ''}`;

  if (href) {
    return (
      <a href={href} className={classNames}>
        {children}
      </a>
    );
  }

  return <div className={classNames}>{children}</div>;
}
