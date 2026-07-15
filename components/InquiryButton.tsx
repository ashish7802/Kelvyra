'use client';

import React from 'react';

interface InquiryButtonProps {
  className?: string;
  children: React.ReactNode;
}

export default function InquiryButton({ className = 'btn btn-primary', children }: InquiryButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-inquiry-modal'));
  };

  return (
    <button 
      onClick={handleClick} 
      className={className}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </button>
  );
}
