"use client";

import { useState, useEffect } from 'react';

interface SuccessMessageProps {
  message: string;
  show: boolean;
  onHide: () => void;
}

export function SuccessMessage({ message, show, onHide }: SuccessMessageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onHide, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  return (
    <div className={`success-message ${isVisible ? 'show' : ''}`}>
      <div className="success-content">
        <i className="fas fa-check-circle"></i>
        <span>{message}</span>
      </div>
    </div>
  );
} 