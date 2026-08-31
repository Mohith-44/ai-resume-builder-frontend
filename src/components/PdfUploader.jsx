import React, {useState} from 'react'

const PdfUploader = ({onExtract}) => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState('')

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
    setResult('')
    setError('')
  }

  const handleUpload = async () => {
    if (!file) return setError('Please select a PDF file')
    setLoading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)

      const token = localStorage.getItem('token')

      const res = await fetch('/api/ai/extract-pdf', {
        method: 'POST',
        body: form,
        headers: token ? { Authorization: token } : {},
      })

      if (!res.ok) {
        const body = await res.json().catch(()=>({message: res.statusText}))
        throw new Error(body.message || 'Upload failed')
      }

      const data = await res.json()
      setResult(data.text || '')
      if (onExtract) onExtract(data.text || '')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='mt-4'>
      <label className='block text-sm font-medium text-gray-700'>Upload PDF to extract text</label>
      <div className='flex items-center gap-2 mt-2'>
        <input type='file' accept='application/pdf' onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading} className='px-3 py-1 bg-blue-600 text-white rounded'>
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
      {error && <p className='text-red-500 text-sm mt-2'>{error}</p>}
      {result && (
        <div className='mt-3'>
          <label className='block text-sm font-medium text-gray-700'>Extracted Text</label>
          <textarea className='w-full h-32 mt-2 p-2 border rounded' value={result} readOnly />
        </div>
      )}
    </div>
  )
}

export default PdfUploader
