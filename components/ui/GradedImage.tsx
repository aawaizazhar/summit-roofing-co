'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

interface GradedImageProps extends Omit<ImageProps, 'onError'> {
  wrapperClassName?: string;
  placeholderNote?: string;
}

export default function GradedImage({
  src,
  alt,
  className = 'photo',
  wrapperClassName,
  placeholderNote,
  ...rest
}: GradedImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`media-failed w-full h-full ${wrapperClassName ?? ''}`}>
        <span>{placeholderNote || alt || 'Architectural roof sheet'}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
