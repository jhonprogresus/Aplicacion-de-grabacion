
import React from 'react';

interface IconProps {
  className?: string;
}

export const MicrophoneIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z" />
    <path d="M5 10a7 7 0 0 0 14 0" />
    <path d="M8 21l8 0" />
    <path d="M12 17l0 4" />
  </svg>
);

export const StopIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M6 6h12v12h-12z" strokeWidth="0" />
  </svg>
);

export const ErrorIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M12 9v4" />
    <path d="M12 16h.01" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" />
    <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
  </svg>
);

export const ClipboardIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
    <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 12l5 5l10 -10" />
  </svg>
);

export const LogoIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        className={className} 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M13.25 3.75L12 3L10.75 3.75L9.5 4.5L8.25 5.25L7.375 6.125L6.5 7L5.625 7.875L4.75 8.75L4.125 9.625L3.5 10.5L3 11.25L2.5 12L3 12.75L3.5 13.5L4.125 14.375L4.75 15.25L5.625 16.125L6.5 17L7.375 17.875L8.25 18.75L9.5 19.5L10.75 20.25L12 21L13.25 20.25L14.5 19.5L15.75 18.75L16.625 17.875L17.5 17L18.375 16.125L19.25 15.25L19.875 14.375L20.5 13.5L21 12.75L21.5 12L21 11.25L20.5 10.5L19.875 9.625L19.25 8.75L18.375 7.875L17.5 7L16.625 6.125L15.75 5.25L14.5 4.5L13.25 3.75Z" 
        stroke="currentColor" 
        strokeWidth="1.5"
    ></path>
    <path 
        d="M8.5 8C8.5 8 9.5 9.5 10.5 10.5C11.5 11.5 12.5 12 12.5 12" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round"
    ></path>
    <path 
        d="M8.5 15.5C8.5 15.5 9.5 14 10.5 13C11.5 12 12.5 11.5 12.5 11.5" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round"
    ></path>
    <path 
        d="M15.5 8C15.5 8 14.5 9.5 13.5 10.5C12.5 11.5 11.5 12 11.5 12" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round"
    ></path>
    <path 
        d="M15.5 15.5C15.5 15.5 14.5 14 13.5 13C12.5 12 11.5 11.5 11.5 11.5" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round"
    ></path>
    </svg>
);
