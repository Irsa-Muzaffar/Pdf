import { Routes, Route, Router } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import PdfToWord from './pages/PdfToWord'
import PdfCompress from './pages/PdfCompress'
import PdfMerge from './pages/PdfMerge'
import JpgToPdf from './pages/JpgToPdf'
import About from './pages/About'
import Contact from './pages/Contact'
import PrivacyPolicy from './pages/PrivacyPolicy'
import QrGenerator from './pages/QrGenerator'
import WordCounter from './pages/WordCounter'
import EditPDF from './pages/EditPdf'
import TranscribeAudio from './pages/TranscribeAudio'
import CompressVideo from './pages/CompressVideo'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pdf-to-word" element={<PdfToWord />} />
        <Route path="/Qr-Code" element={<QrGenerator />} />
        <Route path="/pdf-compress" element={<PdfCompress />} />
        <Route path="/pdf-merge" element={<PdfMerge />} />
        <Route path="/jpg-to-pdf" element={<JpgToPdf />} />
        <Route path="/Word-counter" element={<WordCounter />} />
        <Route path="/Pdf-Editer" element={<EditPDF />} />
        <Route path="/Transcribe" element={<TranscribeAudio />} />
        <Route path="/Compress-Video" element={<CompressVideo />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </Layout>
  )
}

export default App
