import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'outlineDark';
  children: React.ReactNode;
}

export const Button = ({ children, variant = 'primary', className = '', ...props }: ButtonProps) => {
  const baseStyle = "px-8 py-3 rounded-md font-medium transition-all text-sm";
  
  const variants = {
    primary: "bg-[#3498db] text-white hover:bg-[#2980b9] shadow-md",
    outline: "border-2 border-white text-white hover:bg-white hover:text-[#1e3a8a]",
    outlineDark: "border-2 border-[#1e3a8a] text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
