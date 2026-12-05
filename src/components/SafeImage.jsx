import { useState } from "react";

// Image with a soft gradient fallback if the remote URL fails to load.
const SafeImage = ({ src, alt, className = "" }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-100 to-brand-300 font-display text-lg font-bold text-brand-800 ${className}`}
      >
        {alt}
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
};

export default SafeImage;
