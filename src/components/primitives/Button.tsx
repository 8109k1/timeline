import React from 'react';
export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className='', ...props }) => (
  <button className={'px-3 py-1 rounded bg-primary-500 text-white '+className} {...props}>{children}</button>
);
