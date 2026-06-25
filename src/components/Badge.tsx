import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'error' | 'info';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const styles: Record<BadgeVariant, React.CSSProperties> = {
  success: { backgroundColor: '#D1FAE5', color: '#059669' },
  warning: { backgroundColor: '#FEF3C7', color: '#D97706' },
  error: { backgroundColor: '#FEE2E2', color: '#DC2626' },
  info: { backgroundColor: '#DBEAFE', color: '#2563EB' },
};

const Badge: React.FC<BadgeProps> = ({ label, variant = 'info' }) => {
  return (
    <span style={{ ...styles[variant], padding: '2px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 500, display: 'inline-block' }}>
      {label}
    </span>
  );
};

export default Badge;