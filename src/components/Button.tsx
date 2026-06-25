import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'disabled';

interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  onClick?: () => void;
}

const styles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: '#2D6BE4',
    color: '#FFFFFF',
    border: 'none',
    cursor: 'pointer',
  },
  secondary: {
    backgroundColor: '#FFFFFF',
    color: '#2D6BE4',
    border: '1.5px solid #2D6BE4',
    cursor: 'pointer',
  },
  disabled: {
    backgroundColor: '#B0B8C1',
    color: '#FFFFFF',
    border: 'none',
    cursor: 'not-allowed',
  },
};

const Button: React.FC<ButtonProps> = ({ label, variant = 'primary', onClick }) => {
  return (
    <button
      onClick={variant !== 'disabled' ? onClick : undefined}
      style={{
        ...styles[variant],
        padding: '0 16px',
        height: '40px',
        borderRadius: '6px',
        fontSize: '14px',
        fontWeight: 500,
        minWidth: '120px',
      }}
    >
      {label}
    </button>
  );
};

export default Button;