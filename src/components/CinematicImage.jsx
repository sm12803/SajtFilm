import { useState } from 'react'
export default function CinematicImage({ src, srcSet, sizes, alt, className = '', priority = false, parallax = false, atmosphere = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`cinematic-image ${className} ${failed ? 'image-unavailable' : ''}`} data-parallax={parallax || undefined}>
      {/* Painting the filtered fallback behind loaded photos stalls the first scroll. */}
      {failed ? (
        <>
          <div className={`image-fallback ${atmosphere ? 'with-atmosphere' : ''}`} aria-hidden="true">
            <div className="fallback-city">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
            <div className="fallback-street" />
            <div className="fallback-fog" />
            <div className="fallback-figure"><i /></div>
            <div className="fallback-light" />
          </div>
          {alt && <span className="sr-only" role="img" aria-label={alt} />}
        </>
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
