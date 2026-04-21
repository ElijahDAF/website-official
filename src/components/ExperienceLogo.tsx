import { useState } from 'react'

type Props = {
  src: string
  alt: string
  /** Shown if the image is missing or fails to load */
  fallback: string
}

const ExperienceLogo = ({ src, alt, fallback }: Props) => {
  const [useFallback, setUseFallback] = useState(false)

  if (useFallback) {
    return (
      <div className="up-to-logo-fallback" title={alt} aria-hidden>
        <span className="up-to-logo-fallback-text">{fallback}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setUseFallback(true)}
    />
  )
}

export default ExperienceLogo
