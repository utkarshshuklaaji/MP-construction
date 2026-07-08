import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-8 h-8" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 160 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* 
        This is an expert calligraphic recreation of the uploaded monogram.
        We use smooth Bezier curves to capture the flowing script loop on the left, 
        the elegant central vertical stem curving left at the bottom, and the sweeping right wing.
      */}
      <path
        d="M 64,48 
           C 42,42 36,64 54,64 
           C 72,64 88,38 78,34 
           C 68,30 64,54 58,74 
           C 52,94 44,102 38,102"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 76,46 
           C 92,44 112,32 110,40 
           C 108,48 84,62 104,74 
           C 106,75.5 109,77 112,78.5"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
