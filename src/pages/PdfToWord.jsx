import { useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx'
import { saveAs } from 'file-saver'
import FileDropzone from '../components/ui/FileDropzone'
import Button from '../components/ui/Button'
import AdBanner from '../components/ui/AdBanner'
import SEO from '../components/seo/SEO'
import { HiDownload, HiRefresh } from 'react-icons/hi'

// Worker required by pdf.js
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'

export default function PdfToWord() {
  const [file, setFile]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const [error, setError]     = useState('')
  const [progress, setProgress] = useState(0)

  const handleFile = (files) => {
    setFile(files[0])
    setDone(false)
    setError('')
  }

  const convert = async () => {
    if (!file) return
    setLoading(true)
    setError('')
    setProgress(0)

    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      const totalPages = pdf.numPages
      const paragraphs = []

      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i)
        const textContent = await page.getTextContent()
        const lineText = textContent.items.map(item => item.str).join(' ')

        if (lineText.trim()) {
          paragraphs.push(
            new Paragraph({ children: [new TextRun(lineText)] })
          )
        }
        // Add a blank line between pages
        paragraphs.push(new Paragraph({ children: [new TextRun('')] }))
        setProgress(Math.round((i / totalPages) * 100))
      }

      const doc = new Document({
        sections: [{ properties: {}, children: paragraphs }],
      })

      const blob = await Packer.toBlob(doc)
      const outName = file.name.replace(/\.pdf$/i, '') + '.docx'
      saveAs(blob, outName)
      setDone(true)
    } catch (err) {
      console.error(err)
      setError('Conversion failed. Make sure the PDF contains selectable text (not a scanned image).')
    }

    setLoading(false)
  }

  const reset = () => { setFile(null); setDone(false); setError(''); setProgress(0) }

  return (
    <>
      <SEO
        title="PDF to Word Converter – Free Online"
        description="Convert PDF to editable Word DOCX online. 100% free, no email, no upload. Works entirely in your browser."
      />

      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">PDF to Word Converter</h1>
        <p className="text-gray-500 mb-8">Convert your PDF to an editable .docx file. Your file never leaves your device.</p>

        <AdBanner />

        {!file ? (
          <FileDropzone
            onFileAccepted={handleFile}
            accept={{ 'application/pdf': ['.pdf'] }}
            label="Drag & drop your PDF file here"
          />
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <Button variant="outline" onClick={reset}><HiRefresh /> Change file</Button>
            </div>

            {loading && (
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-brand-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {done ? (
              <p className="text-emerald-600 font-semibold">✓ Download started! Check your Downloads folder.</p>
            ) : (
              <Button onClick={convert} disabled={loading}>
                <HiDownload />
                {loading ? `Converting… ${progress}%` : 'Convert to Word'}
              </Button>
            )}
          </div>
        )}

        <AdBanner />

        {/* SEO content */}
        <section className="mt-12 prose prose-gray max-w-none">
          <h2>How to Convert PDF to Word</h2>
          <p>
            Converting a PDF to an editable Word document used to require desktop software.
            With PDFToolsFree you can do it right in your browser — no downloads, no account, completely free.
          </p>
          <ol>
            <li>Drag and drop your PDF file into the upload area above.</li>
            <li>Click <strong>Convert to Word</strong>.</li>
            <li>Your <code>.docx</code> file will download automatically in seconds.</li>
          </ol>

          <h2>Is it safe?</h2>
          <p>
            Absolutely. All conversion is handled locally by your browser using JavaScript.
            Your file is never sent to any server. You could even disconnect your internet after
            the page loads and the tool would still work.
          </p>

          <h2>What types of PDFs work?</h2>
          <p>
            The tool works best with <strong>text-based PDFs</strong> — documents created digitally
            (exported from Word, Google Docs, etc.). Scanned PDFs are essentially images and do not
            contain selectable text, so the output may be empty. For scanned documents, an OCR
            (Optical Character Recognition) tool is needed.
          </p>

          <h2>Is there a file size limit?</h2>
          <p>
            The maximum supported file size is <strong>25 MB</strong>. Most PDFs are well under
            this limit. Very large files may slow down your browser during processing.
          </p>
        </section>
      </div>
    </>
  )
}
