import React from 'react';
import './Button.css';
import type { ButtonProps } from '../../../core/Types';

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}) => {

  const checkVariant = `btn--${variant}`;
  const checkSize = `btn--${size}`;

  return (
    <button
      className={`btn ${checkVariant} ${checkSize} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
