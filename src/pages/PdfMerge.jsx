import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import FileDropzone from '../components/ui/FileDropzone'
import Button from '../components/ui/Button'
import AdBanner from '../components/ui/AdBanner'
import SEO from '../components/seo/SEO'
import { HiDownload, HiTrash, HiPlus } from 'react-icons/hi'

export default function PdfMerge() {
  const [files, setFiles]     = useState([])
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const [error, setError]     = useState('')

  const addFiles   = (newFiles) => { setFiles(prev => [...prev, ...newFiles]); setDone(false); setError('') }
  const removeFile = (idx)      => setFiles(prev => prev.filter((_, i) => i !== idx))

  const merge = async () => {
    if (files.length < 2) { setError('Please add at least 2 PDF files.'); return }
    setLoading(true); setError('')
    try {
      const merged = await PDFDocument.create()
      for (const file of files) {
        const buf  = await file.arrayBuffer()
        const doc  = await PDFDocument.load(buf, { ignoreEncryption: true })
        const pages = await merged.copyPages(doc, doc.getPageIndices())
        pages.forEach(p => merged.addPage(p))
      }
      const bytes = await merged.save()
      saveAs(new Blob([bytes], { type: 'application/pdf' }), 'merged.pdf')
      setDone(true)
    } catch (err) {
      console.error(err)
      setError('Merge failed. Make sure all files are valid, unencrypted PDFs.')
    }
    setLoading(false)
  }

  return (
    <>
      <SEO
        title="PDF Merger – Combine PDFs Free Online"
        description="Merge multiple PDF files into one. Free, browser-based — your files never leave your device."
      />
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">PDF Merger</h1>
        <p className="text-gray-500 mb-8">Combine multiple PDF files into one. Drag to reorder (coming soon).</p>

        <AdBanner />

        <FileDropzone
          onFileAccepted={addFiles}
          accept={{ 'application/pdf': ['.pdf'] }}
          multiple
          label="Drag & drop PDFs here (multiple allowed)"
        />

        {files.length > 0 && (
          <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col gap-2">
            {files.map((f, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-2">
                <span className="text-sm font-medium text-gray-700 truncate">{i + 1}. {f.name}</span>
                <button onClick={() => removeFile(i)} className="text-gray-400 hover:text-red-500 ml-4">
                  <HiTrash />
                </button>
              </div>
            ))}
          </div>
        )}

        {error && <p className="mt-3 text-red-500 text-sm">{error}</p>}

        {files.length > 0 && (
          <div className="mt-4 flex gap-3">
            <Button onClick={merge} disabled={loading}>
              <HiDownload />
              {loading ? 'Merging…' : `Merge ${files.length} PDFs`}
            </Button>
          </div>
        )}

        {done && <p className="mt-3 text-emerald-600 font-semibold">✓ merged.pdf downloaded!</p>}

        <AdBanner />

        <section className="mt-12 prose prose-gray max-w-none">
          <h2>How to Merge PDF Files</h2>
          <p>
            Add all the PDF files you want to combine using the upload area above.
            You can add as many files as you need. Then click <strong>Merge PDFs</strong> and
            a single combined PDF will download to your device.
          </p>
          <h2>Can I Control the Page Order?</h2>
          <p>
            Files are merged in the order they appear in the list. Remove and re-add files
            to change their order. A drag-to-reorder feature is coming soon.
          </p>
          <h2>Are Encrypted PDFs Supported?</h2>
          <p>
            Password-protected PDFs cannot be merged without first removing the password.
            Use a PDF unlocker tool first, then merge here.
          </p>
        </section>
      </div>
    </>
  )
}
