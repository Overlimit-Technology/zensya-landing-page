'use client';

import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { useHeroTheme } from '@/lib/hero-theme';

interface ImagePlaceholderProps {
  src?: string;
  label: string;
  /** 'lg' = h-48 (large cards), 'sm' = h-32 (small cards) */
  size?: 'lg' | 'sm';
  className?: string;
}

export default function ImagePlaceholder({
  src,
  label,
  size = 'lg',
  className = '',
}: ImagePlaceholderProps) {
  const [failed, setFailed] = useState(false);
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const height = size === 'lg' ? 'h-56' : 'h-40';
  const showImage = Boolean(src && !failed);

  return (
    <div
      className={`feature-preview relative w-full overflow-hidden rounded-xl ${height} ${className}`}
      style={showImage ? {
        border: dark ? '1px solid rgba(84,197,197,0.15)' : '1px solid rgba(255,255,255,0.9)',
        background: dark
          ? 'linear-gradient(135deg, #0E2D3E 0%, #0A1F2E 52%, #071B2E 100%)'
          : 'linear-gradient(135deg, #F8FCFF 0%, #EEF8F6 52%, #FFFFFF 100%)',
        boxShadow: dark
          ? 'inset 0 1px 0 rgba(84,197,197,0.08), 0 16px 38px rgba(0,0,0,0.3)'
          : 'inset 0 1px 0 rgba(255,255,255,0.9), 0 16px 38px rgba(15,23,42,0.08)',
      } : {
        border: '2px dashed #D1D5DB',
        background: '#F3F4F6',
      }}
    >
      {showImage ? (
        <>
          <div className="feature-preview-orb pointer-events-none absolute -left-10 -top-14 h-32 w-32 rounded-full bg-[rgba(0,191,179,0.2)] blur-3xl" />
          <div className="pointer-events-none absolute -right-12 bottom-0 h-28 w-28 rounded-full bg-[rgba(56,189,248,0.16)] blur-3xl" />
          <div
            className="absolute inset-3 overflow-hidden rounded-lg shadow-[0_14px_34px_rgba(10,31,46,0.12)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.025] group-hover:shadow-[0_22px_46px_rgba(10,31,46,0.16)]"
            style={{
              border: dark ? '1px solid rgba(84,197,197,0.12)' : '1px solid rgba(255,255,255,0.8)',
              background: dark ? 'rgba(14,45,62,0.95)' : 'rgba(255,255,255,0.9)',
            }}
          >
            <Image
              src={src ?? ''}
              alt={label}
              fill
              sizes={size === 'lg' ? '(min-width: 768px) 45vw, 100vw' : '(min-width: 768px) 30vw, 100vw'}
              unoptimized
              className="object-contain object-center p-2 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              onError={() => setFailed(true)}
            />
            <div className="feature-preview-sheen pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.16)_36%,rgba(255,255,255,0.62)_50%,rgba(255,255,255,0.12)_64%,transparent_100%)]" />
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2.5">
          <ImageIcon className="h-10 w-10 text-[#D1D5DB]" />
          <span className="text-sm text-[#9CA3AF]">
            Screenshot del módulo próximamente
          </span>
        </div>
      )}
    </div>
  );
}
