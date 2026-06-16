import React, { useState, useEffect } from "react";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const getProxyUrl = (url: string | undefined): string => {
  if (!url) return "";
  if (
    url.startsWith("/") ||
    url.startsWith("data:") ||
    url.includes("images.unsplash.com")
  ) {
    return url;
  }
  return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
};

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  fallbackSrc = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
  alt,
  className,
  ...props
}) => {
  // Initialize state synchronously to avoid first-render with an empty string
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(() => {
    return src ? getProxyUrl(src) : fallbackSrc;
  });
  const [hasFailed, setHasFailed] = useState<boolean>(false);

  useEffect(() => {
    if (src) {
      setCurrentSrc(getProxyUrl(src));
      setHasFailed(false);
    } else {
      setCurrentSrc(fallbackSrc || undefined);
      setHasFailed(false);
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!hasFailed) {
      setHasFailed(true);
      setCurrentSrc(fallbackSrc || undefined);
    }
  };

  // If there's truly no src, map to undefined so React doesn't write an empty string to the DOM
  const finalSrc = currentSrc || undefined;

  return (
    <img
      src={finalSrc}
      onError={handleError}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
};
