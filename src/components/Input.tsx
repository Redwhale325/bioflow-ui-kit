import React from 'react';

interface InputProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({ placeholder = 'Enter value...', value, onChange }) => {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: '240px',
        height: '40px',
        borderRadius: '6px',
        border: '1px solid #D1D5DB',
        padding: '0 12px',
        fontSize: '14px',
        color: '#111827',
        outline: 'none',
        boxSizing: 'border-box',
      }}
    />
  );
};

export default Input;