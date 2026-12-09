import { useEffect } from 'react'

/**
 * AdBanner – Google AdSense unit.
 * Replace data-ad-client and data-ad-slot with your real values after AdSense approval.
 * Until then this renders an empty placeholder so layout stays intact.
 */
export default function AdBanner({ slot = 'YYYYYYYYYY', format = 'auto' }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (_) {}
  }, [])

  // During development / before AdSense approval, show a grey placeholder
  if (!window.adsbygoogle || !import.meta.env.PROD) {
    return (
      <div className="w-full h-24 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-300 my-6">
        Ad Placeholder
      </div>
    )
  }

  return (
    <ins
      className="adsbygoogle block my-6"
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  )
}
