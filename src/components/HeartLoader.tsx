import React from 'react';

interface HeartLoaderProps {
  sizeClass?: string;
  wrapperClass?: string;
}

export const HeartLoader: React.FC<HeartLoaderProps> = ({ 
  sizeClass = "text-[7.5rem]", 
  wrapperClass = "w-48 h-48" 
}) => {
  return (
    <div className={`relative ${wrapperClass} mx-auto flex items-center justify-center`}>
      <span 
        className={`material-symbols-outlined text-primary ${sizeClass} leading-none animate-heartbeat`} 
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        favorite
      </span>
    </div>
  );
};
