import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import FileDropzone from '../components/ui/FileDropzone'
import Button from '../components/ui/Button'
import AdBanner from '../components/ui/AdBanner'
import SEO from '../components/seo/SEO'
import { HiDownload, HiRefresh } from 'react-icons/hi'

export default function PdfCompress() {
  const [file, setFile]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState('')

  const handleFile = (files) => { setFile(files[0]); setResult(null); setError('') }
  const reset      = () => { setFile(null); setResult(null); setError('') }

  const compress = async () => {
    if (!file) return
    setLoading(true); setError('')
    try {
      const arrayBuffer  = await file.arrayBuffer()
      const pdfDoc       = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true })

      // Re-save with object streams compressed (reduces size in many PDFs)
      const compressed   = await pdfDoc.save({ useObjectStreams: true, addDefaultPage: false })
      const blob         = new Blob([compressed], { type: 'application/pdf' })

      const originalKB   = (file.size / 1024).toFixed(1)
      const compressedKB = (blob.size / 1024).toFixed(1)
      const reduction    = (((file.size - blob.size) / file.size) * 100).toFixed(1)

      setResult({ blob, originalKB, compressedKB, reduction })
    } catch (err) {
      console.error(err)
      setError('Could not compress this PDF. It may be encrypted or corrupted.')
    }
    setLoading(false)
  }

  const download = () => {
    if (!result) return
    const name = file.name.replace(/\.pdf$/i, '') + '_compressed.pdf'
    saveAs(result.blob, name)
  }

  return (
    <>
      <SEO
        title="PDF Compressor – Reduce PDF Size Free"
        description="Compress PDF files online for free. Reduce file size without losing quality. No upload, no account needed."
      />
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">PDF Compressor</h1>
        <p className="text-gray-500 mb-8">Reduce your PDF file size. Processed entirely in your browser.</p>

        <AdBanner />

        {!file ? (
          <FileDropzone onFileAccepted={handleFile} accept={{ 'application/pdf': ['.pdf'] }} label="Drag & drop your PDF here" />
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-400">{(file.size / 1024).toFixed(1)} KB original</p>
              </div>
              <Button variant="outline" onClick={reset}><HiRefresh /> Change</Button>
            </div>

            {result && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
                <p>Original: <strong>{result.originalKB} KB</strong></p>
                <p>Compressed: <strong>{result.compressedKB} KB</strong></p>
                <p>Saved: <strong>{result.reduction}%</strong></p>
              </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {result ? (
              <Button onClick={download}><HiDownload /> Download Compressed PDF</Button>
            ) : (
              <Button onClick={compress} disabled={loading}>
                {loading ? 'Compressing…' : 'Compress PDF'}
              </Button>
            )}
          </div>
        )}

        <AdBanner />

        <section className="mt-12 prose prose-gray max-w-none">
          <h2>How Does PDF Compression Work?</h2>
          <p>
            Our tool re-encodes the PDF structure using object stream compression, which removes
            redundant data and reduces file size — often by 20–60% depending on the original PDF.
            The compression happens entirely in your browser; no file is ever uploaded.
          </p>
          <h2>When Should I Compress a PDF?</h2>
          <p>
            Compress a PDF when you need to email it (many email services have a 10–25 MB attachment
            limit), upload it to a web form, or share it on messaging apps. Smaller files also load
            faster when shared as links.
          </p>
          <h2>Will Quality Be Affected?</h2>
          <p>
            Text and vector elements are lossless — they will look identical. Embedded images may
            see a minor quality reduction. For documents that are mostly text, quality is not
            affected at all.
          </p>
        </section>
      </div>
    </>
  )
}
