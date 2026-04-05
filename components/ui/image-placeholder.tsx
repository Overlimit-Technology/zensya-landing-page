'use client';

import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { useState } from 'react';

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
  const height = size === 'lg' ? 'h-48' : 'h-32';
  const showImage = src && !failed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl ${height} ${
        showImage
          ? 'border border-[#E5E7EB]'
          : 'border-2 border-dashed border-[#D1D5DB] bg-[#F3F4F6]'
      } ${className}`}
    >
      {showImage ? (
        <Image
          src={src}
          alt={label}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          onError={() => setFailed(true)}
        />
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
