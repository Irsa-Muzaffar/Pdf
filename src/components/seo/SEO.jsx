import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description }) {
  const fullTitle = title
    ? `${title} | PDFToolsFree`
    : 'PDFToolsFree – Convert, Compress & Merge PDF Online'

  const desc = description || 'Free online PDF tools. No login required. Files never leave your browser.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={desc} />
    </Helmet>
  )
}
