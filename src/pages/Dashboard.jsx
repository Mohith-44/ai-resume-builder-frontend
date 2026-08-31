import { FilePenIcon, LoaderCircle, PencilIcon, PlusIcon, TrashIcon, UploadCloud, UploadCloudIcon, XIcon } from 'lucide-react'
import { dummyResumeData } from '../assets/assets'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist'
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'


GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl

const extractPdfText = async (file) => {
  if (!file) return ''
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await getDocument({ data: arrayBuffer }).promise
  let text = ''
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum)
    const content = await page.getTextContent()
    const pageText = content.items.map((item) => item.str).join(' ')
    text += pageText + '\n\n'
  }
  return text.trim()
}

const Dashboard = () => {

  const {user, token} = useSelector(state => state.auth)

  const colors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"]
  const [allResumes, setAllResumes] = useState([])
  const [showCreateResume, setShowCreateResume] = useState(false)
  const [showUploadResume, setShowUploadResume] = useState(false)
  const [title, setTitle] = useState('')
  const [resume, setResume] = useState(null)
  const [editResumeId, setEditResumeId] = useState('')

  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  const loadAllResumes = async () => {
    try {
      if (!token) return
      const { data } = await api.get('/api/users/resumes', { headers: { Authorization: token } })
      setAllResumes(data.resumes || [])
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }
  
  const createResume = async (event) => {
    try {
      event.preventDefault()
      const { data } = await api.post('/api/resumes/create', { title }, { headers: { Authorization: token } })
      setAllResumes((prev) => [...prev, data.resume])
      setTitle('')
      setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const uploadResume = async (event) => {
  event.preventDefault()

  const authToken = token || localStorage.getItem('token')

  if (!resume) {
    toast.error('Please select a PDF file to upload.')
    return
  }

  if (!title.trim()) {
    toast.error('Please enter a resume title before uploading.')
    return
  }

  if (!authToken) {
    toast.error('Your session has expired. Please log in again.')
    navigate('/login')
    return
  }

  setIsLoading(true)

  try {
    const resumeText = await extractPdfText(resume)

    if (!resumeText) {
      throw new Error('Unable to extract text from the selected PDF.')
    }

    const { data } = await api.post(
      '/api/ai/upload-resume',
      { title: title.trim(), resumeText },
      { headers: { Authorization: authToken } }
    )

    setTitle('')
    setResume(null)
    setShowUploadResume(false)

    navigate(`/app/builder/${data.resumeId}`)

  } catch (error) {
    toast.error(
      error?.response?.data?.message || error.message
    )
  } finally {
    setIsLoading(false)
  }
}

  const editTitle = async (event) => {
    try {
      event.preventDefault()
      const {data} = await api.put(`/api/resumes/update/`, {resumeId : editResumeId, resumeData : {title}}, { headers: { Authorization: token } })
      setAllResumes(allResumes.map(resume => resume._id === editResumeId ? {...resume, title} : resume))
      setTitle('')
      setEditResumeId('')
      toast.success(data.message)
    } catch (error) {
       toast.error(error?.response?.data?.message || error.message)
    }
  }

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm('Confirm deleting this resume?')
      if(confirm){
      const {data} = await api.delete(`/api/resumes/delete/${resumeId}`, { headers: { Authorization: token } })
      setAllResumes(allResumes.filter(resume => resume._id !== resumeId))
      toast.success(data.message)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
    
  }


  useEffect(() => {
    loadAllResumes()
  }, [token])

  return (
    <div> 
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <p className='text-2l font-medium mb-6 bg-gradient-to-r from-slate-600 to-slate-600 to-slate-700 bg-clip-text text-transparent sm:hidden'>Welcome, Jon Snow</p>
        <div className='flex gap-4'>
          <button onClick={()=>setShowCreateResume(true)} className='w-full bg-white sm:max-w-36 h-44 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <PlusIcon className='size-11 transtion-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white- rounded-full'/>
            <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>Create Resume</p>
          </button>

          <button onClick={()=>setShowUploadResume(true)} className='w-full bg-white sm:max-w-36 h-44 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-purple-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <UploadCloudIcon className='size-11 transtion-all duration-300 p-2.5 bg-gradient-to-br from-purple-300 to-purple-500 text-white- rounded-full'/>
            <p className='text-sm group-hover:text-purple-600 transition-all duration-300'>Upload Existing</p>
          </button>
        </div>

        <hr className='border-slate-300 my-6 sm:w-[305px]'/>
        <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap">
          {allResumes.map((resume, index)=>{
            const baseColor = colors[index % colors.length];
            return(
              <button key = {index} onClick={()=> navigate(`/app/builder/${resume._id}`, { state: { resume } })} className='relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer' style={{background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`, borderColor: baseColor+'40'}}>
                <FilePenIcon className="size-7 group-hover:scale-105 transition-all" style={{ color: baseColor }}/>
                <p className='text-sm group-hover:scale-105 transition-all px-2 text-center' style={{ color: baseColor }}>{resume.title}</p>
                <p className='absolute bottom-1 text text-[11px] text-slate-400 group-hover:text-slate-500 transition-all duration-300 px-2 text-center' style={{ color: baseColor + '90'}}>
                  Updated on {new Date(resume.updatedAt).toLocaleDateString()}
                </p>
                <div onClick={e=> e.stopPropagation()} className='absolute top-1 right-1 group-hover:flex items-center hidden'>
                  <TrashIcon onClick={()=> deleteResume(resume._id)} className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors'/>
                  <PencilIcon onClick={()=> {setEditResumeId(resume._id); setTitle(resume.title)}} className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors'/>
                </div>

              </button>
            )
          })}
        </div>

            {
              showCreateResume && (
                <form onSubmit={createResume} onClick={()=> setShowCreateResume(false)} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center' >
                  <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                    <h2 className='text-xl font-bold mb-4'>Create a Resume</h2>
                    <input onChange={(e)=> setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-purple-600 ring-purple-600' required/>
                    <button className='w-full py-2 bg-purple-600 text-white rounded hover:bg-blue-700 transition-colors'>Create Resume</button>
                    <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer trabsition-colors' onClick={()=>{setShowCreateResume(false); setTitle('')}}/>
                  </div>

                </form>
              )
            }

            {showUploadResume && (
              <form onSubmit={uploadResume} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center' >
                  <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                    <h2 className='text-xl font-bold mb-4'>Upload Resume</h2>
                    <input onChange={(e)=> setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-purple-600 ring-purple-600' required/>
                    <div>
                      <label htmlFor="resume-input" className="block text-sm text-slate-700">
                        Select resume file
                        <div className='flex flex-col items-center justify-center gap-2 border group text-slate-400 border-slate-400 border-dashed rounded-md p-4 py-10 my-4 hover:border-purple-500 hover:text-purple-700 cursor-pointer transition-colors'>
                        { resume ? (
                          <p className='text-purple-700'>{resume.name}</p>
                        ) : (
                          <>
                          <UploadCloud className='size-14 stroke-1'/>
                          <p>Upload Resume</p>
                          </>
                        )}
                        </div>
                      </label>
                      <input type="file" id='resume-input' accept='.pdf' hidden onChange={(e)=>setResume(e.target.files[0])}/>
                    </div>
                    <button disabled={isLoading} type='submit' className='w-full py-2 bg-purple-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2'>
                    {isLoading && <LoaderCircle className='animate-spin size-4 text-white'/>}
                    {isLoading ? 'Uploading...' : 'Upload Resume'}
                    </button>
                    <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer trabsition-colors' onClick={()=>{setShowUploadResume(false); setTitle('')}}/>
                  </div>

                </form>
            )

            }

            {
              editResumeId && (
                <form onSubmit={editTitle} onClick={()=> setEditResumeId('')} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center' >
                  <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                    <h2 className='text-xl font-bold mb-4'>Edit Resume Title</h2>
                    <input onChange={(e)=> setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-purple-600 ring-purple-600' required/>
                    <button className='w-full py-2 bg-purple-600 text-white rounded hover:bg-blue-700 transition-colors'>Update</button>
                    <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer trabsition-colors' onClick={()=>{setEditResumeId(''); setTitle('')}}/>
                  </div>

                </form>
              )
            }

      </div>
    </div>
  )
}

export default Dashboard
