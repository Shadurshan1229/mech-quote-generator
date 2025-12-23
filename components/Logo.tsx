'use client';

interface LogoProps {
  logoUrl?: string;
}

export default function Logo({ logoUrl }: LogoProps) {
  if (logoUrl) {
    return (
      <div className="relative flex items-center">
        <img 
          src={logoUrl} 
          alt="Logo" 
          className="max-h-12 max-w-32 object-contain"
          style={{ maxHeight: '48px' }}
        />
      </div>
    );
  }
  
  // Empty by default - just show empty space
  return (
    <div className="w-12 h-12"></div>
  );
}
