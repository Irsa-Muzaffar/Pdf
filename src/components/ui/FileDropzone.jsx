import { useDropzone } from 'react-dropzone'
import { HiUpload } from 'react-icons/hi'

export default function FileDropzone({ onFileAccepted, accept, multiple = false, label }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => onFileAccepted(files),
    accept,
    multiple,
    maxSize: 25 * 1024 * 1024, // 25 MB
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200
        ${isDragActive
          ? 'border-brand-500 bg-brand-50 drop-active'
          : 'border-gray-300 hover:border-brand-400 hover:bg-brand-50/40'}`}
    >
      <input {...getInputProps()} />
      <HiUpload className="mx-auto mb-4 text-brand-500" size={40} />
      <p className="text-lg font-semibold text-gray-700">
        {isDragActive ? 'Drop your file here…' : (label || 'Drag & drop your file here')}
      </p>
      <p className="text-sm text-gray-400 mt-1">or click to select — max 25 MB</p>
    </div>
  )
}
