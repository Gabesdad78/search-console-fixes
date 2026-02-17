'use client';

import { useEffect, useState } from 'react';

interface AdSlotProps {
  slot: string;
  format?: 'auto' | 'horizontal' | 'vertical' | 'rectangle';
  className?: string;
  style?: React.CSSProperties;
}

export default function AdSlot({ 
  slot, 
  format = 'auto', 
  className = '',
  style = {} 
}: AdSlotProps) {
  const [adsEnabled, setAdsEnabled] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    const enabled = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
    setAdsEnabled(enabled);
    
    if (enabled) {
      const consent = localStorage.getItem('cookie-consent');
      setConsentGiven(consent === 'accepted');
    }
  }, []);

  useEffect(() => {
    if (adsEnabled && consentGiven && typeof window !== 'undefined' && (window as any).adsbygoogle) {
      try {
        (window as any).adsbygoogle.push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, [adsEnabled, consentGiven]);

  if (!adsEnabled || !consentGiven) {
    return null;
  }

  const formatStyles: Record<string, React.CSSProperties> = {
    auto: { display: 'block' },
    horizontal: { display: 'block', height: '90px', width: '100%' },
    vertical: { display: 'block', height: '600px', width: '300px' },
    rectangle: { display: 'block', height: '250px', width: '300px' },
  };

  return (
    <ins
      className={`adsbygoogle ${className}`}
      style={{ ...formatStyles[format], ...style }}
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={format === 'auto' ? 'true' : 'false'}
    />
  );
}
