import { ArrowLeftIcon, Loader } from 'lucide-react'
import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { dummyResumeData } from '../assets/assets'
import ResumePreview from '../components/ResumePreview'
import api from '../configs/api'

const Preview = () => {
  const { resumeId } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [resumeData, setResumeData] = useState(null)

  const getAccentColor = (resume) => {
    const value = resume?.accent_color ?? resume?.accentColor
    return typeof value === 'string' && value.trim() ? value.trim() : '#3B82F6'
  }

  const loadResumeData = async () => {
    try {
      const { data } = await api.get(`/api/resumes/public/${resumeId}`)
      setResumeData(data.resume)
    } catch (error) {
      console.log(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(()=>{
    loadResumeData()
  },[])

  return resumeData ? (
    <div className='min-h-screen bg-white'> 
      <div className='max-w-3xl mx-auto py-6'>
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColour={getAccentColor(resumeData)}
          classes='py-0 shadow-none border-0'
        />
      </div>
    </div>
  ) : (
      <div>
        {isLoading ? <Loader /> : (
          <div className='min-h-screen flex flex-col items-center justify-center py-20'>
            <p className='text-center text-6xl text-slate-400 font-medium'>Resume not found</p>
            <a href="/" className='mt-6 bg-blue-500 hover:bg-blue-600 rounded-full text-white px-6 h-9 m-1 ring-offset-1 ring-1 ring-blue-400 inline-flex items-center transition-colors '>
              <ArrowLeftIcon className='me-2 size-4'/>
              go to dashboard
            </a>
          </div>
        )}
      </div>
  )
}

export default Preview