import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import api from '../configs/api'
import { dummyResumeData } from '../assets/assets'
import { ArrowLeftIcon, Briefcase, ChevronLeft, ChevronRight, EyeIcon, EyeOffIcon, DownloadIcon, FileText, FolderIcon, GraduationCap, Share2Icon, Sparkles, User } from 'lucide-react'
import PersonalInfoForm from '../components/PersonalInfoForm'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'


const emptyResume = {
  _id: '',
  title: '',
  personal_info: {},
  professional_summary: '',
  experience: [],
  education: [],
  project: [],
  skills: [],
  template: 'classic',
  accent_color: '#3B82F6',
  public: false,
}

const loadExistingResume = async () => {
  try {
    const {data} = await api.get('/api/resumes/get/' + resumeId, {headers : {Authorization: token}})
    if(data.resume){
      setResumeData(data.resume)
      document.title = data.resume.title
    }
  }
  catch {
    console.log(error.message)
  }
}

const getResumeByconsId = (resumeId) =>
  dummyResumeData.find((resume) => resume._id === resumeId)

const normalizeResume = (resume = {}) => ({
  ...emptyResume,
  ...resume,
  accent_color: resume.accent_color ?? resume.accentColor ?? '#3B82F6',
  personal_info: resume.personal_info ?? {},
  experience: Array.isArray(resume.experience) ? resume.experience : [],
  education: Array.isArray(resume.education)
    ? resume.education.map((edu) => ({
        ...edu,
        field: edu.field ?? edu.field_of_study ?? '',
        graduation_date: edu.graduation_date ?? edu.grad_date ?? '',
      }))
    : [],
  project: Array.isArray(resume.project)
    ? resume.project
    : Array.isArray(resume.projects)
      ? resume.projects
      : [],
  skills: Array.isArray(resume.skills) ? resume.skills : [],
})

const resolveResume = (resumeId, routedResume) => {
  if (routedResume?._id === resumeId) return normalizeResume(routedResume)
  return normalizeResume(getResumeById(resumeId))
}

const ResumeBuilder = () => {
  const { resumeId } = useParams()
  const { state } = useLocation()
  const routedResume = state?.resume
  const { token } = useSelector((state) => state.auth)

  const [resumeData, setResumeData] = useState(() => resolveResume(resumeId, routedResume))
  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)

  const sections = [
    {id: "Personal", name:"Personal Info", icon: User},
    {id: "Summary", name:"Summary", icon: FileText},
    {id: "Experience", name:"Experience", icon: Briefcase},
    {id:"Education", name:"Education", icon: GraduationCap}, 
    {id:"Projects", name:"Projects", icon: FolderIcon}, 
    {id:"Skills", name:"Skills", icon: Sparkles}, 
  ]

  const activeSection = sections[activeSectionIndex] ?? sections[0]

  const loadResumeById = async () => {
    try {
      if (!resumeId || routedResume || !token) return
      const { data } = await api.get(`/api/resumes/get/${resumeId}`, { headers: { Authorization: token } })
      setResumeData(normalizeResume(data.resume))
    } catch (error) {
      console.error(error?.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    const resume = resolveResume(resumeId, routedResume)
    setResumeData(resume)
    document.title = resume?.title || 'Resume Builder'
    loadResumeById()
  }, [resumeId, routedResume, token])

  const changeResumeVisibility = async () => {
    try {
      const payload = {
        resumeId,
        resumeData: { public: !resumeData.public }
      }

      const { data } = await api.put('/api/resumes/update', payload, { headers: { Authorization: token } })

      setResumeData({ ...resumeData, public: !resumeData.public })
      toast.success(data.message)
    } catch (error) {
      console.error('error saving resume visibility: ', error)
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const handleShare = () => {
    const frontendUrl = window.location.href.split('/app')[0];
    const resumeUrl = frontendUrl + '/view/' + resumeId;
    if (navigator.share) {
      navigator.share({url: resumeUrl, text: 'Check out my resume!'});
    }
    else{
      alert('Share not supported')
    }
  }

  const downloadResume = () => {
    window.print();
  }

  const saveResume = async () => {
    try {
      const updatedResumeData = structuredClone(resumeData)

      if (updatedResumeData.personal_info && updatedResumeData.personal_info.image instanceof File) {
        delete updatedResumeData.personal_info.image
      }

      if (Array.isArray(updatedResumeData.project)) {
        updatedResumeData.projects = updatedResumeData.project
        delete updatedResumeData.project
      }

      const payload = {
        resumeId,
        resumeData: updatedResumeData,
        removeBackground,
      }

      const { data } = await api.put('/api/resumes/update', payload, { headers: { Authorization: token } })

      setResumeData(normalizeResume(data.resume))
      toast.success(data.message)
      return data
    } catch (error) {
      console.error('error saving resume: ', error)
      toast.error(error?.response?.data?.message || error.message)
      throw error
    }
  }

  return (
    <div> 
      
      <div className='max-w-7xl mx-auto px-4 py-6'>
        <Link to={'/app'} className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
        <ArrowLeftIcon className='size-4 h-4'/>Back to Dashboard
        </Link>
      </div>

      <div className='max-w-7xl mx-auto px-4 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
          {     /* Left Panel */    }
           <div className='relative lg:col-span-5 rounded-lg'>
            <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1'>
              { /* progress bar using activesectionIndex */}
              <hr className='absolute top-0 left-0 right-0 border-2 border-gray-200'/>
              <hr className='absolute top-0 left-0 h-1 bg-gradient-to-r form-blue-500 to-blue-600 border-none transtion-all duration-2000' style={{width:`${activeSectionIndex * 100 / (sections.length-1)}%`}}/>

              {/* Section Navigation*/}
              <div className='flex justify-between items-center mb-6 border-b border-gray-300 py-1'>
                <div className='flex items-center gap-2'>
                  <TemplateSelector selectedTemplate={resumeData.template} onChange={(template)=>setResumeData(prev => ({...prev, template}))} />
                  <ColorPicker selectedColor={resumeData.accent_color} onChange={(color)=>setResumeData(prev => ({...prev, accent_color: color}))}/>
                </div>
                <div className='flex items-center gap-2'>
                
                </div>
                <div className='flex items-center'>
                  {activeSectionIndex !== 0 && (
                    <button onClick={()=> {setActiveSectionIndex((prevIndex)=>Math.max(prevIndex-1, 0))}} className='flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all' disabled={activeSectionIndex === 0}>
                      <ChevronLeft className='size-4'/> Previous
                    </button>
                  )}

                  <button onClick={() => setActiveSectionIndex((prevIndex) => Math.min(prevIndex + 1, sections.length - 1))} className='flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all' disabled={activeSectionIndex === sections.length - 1}>
                      <ChevronRight className='size-4'/> Next
                  </button>

                </div>
              </div>

              {/* Form Content */}
              <div className='space-y-6'>
                  {activeSection.id === 'Personal' && (
                    <PersonalInfoForm data={resumeData.personal_info} onChange={(data)=> setResumeData(prev => ({...prev, personal_info:data}))} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground}/>
                  )}
                  {activeSection.id === 'Summary' && (
                    <>
                      <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={(data)=> setResumeData(prev => ({...prev, professional_summary:data}))} setResumeData={setResumeData}/>
                
                    </>
                  )} 
                  {activeSection.id === 'Experience' && (
                    <ExperienceForm data={resumeData.experience} onChange={(data)=> setResumeData(prev => ({...prev, experience:data}))}/>
                  )}
                  {activeSection.id === 'Education' && (
                    <EducationForm data={resumeData.education} onChange={(data)=> setResumeData(prev => ({...prev, education:data}))}/>
                  )}
                  {activeSection.id === 'Projects' && (
                    <ProjectForm data={resumeData.project} onChange={(data)=> setResumeData(prev => ({...prev, project:data}))}/>
                  )}
                  {activeSection.id === 'Skills' && (
                    <SkillsForm data={resumeData.skills} onChange={(data) => setResumeData((prev) => ({ ...prev, skills: data }))} />
                  )}
                  
              </div>
                <button onClick={saveResume} className='bg-gradient-to-br from-blue-100 to-blue-300 ring-blue-200 text-blue-600 ring hover:ring-blue-400 transition-all rounded-md px-6 py-2 mt-6 text-sm'>
                  Save Changes
                </button>
            </div>

           </div>
          {     /* Right Panel */    }
           <div className='lg:col-span-7 max-lg:mt-6'>
              <div className='relative w-full'>
                    <div className='absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2'>
                      {resumeData.public && (
                        <button onClick={handleShare} className='flex items-center gap-2 p-2 px-4 bg-blue-100 text-xs bg-gradient-to-br from-blue-100 to-blue-300 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                          <Share2Icon className='size-4' />Share
                        </button>
                      )}
                      <button onClick={changeResumeVisibility} className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-300 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                        {resumeData.public ? <EyeIcon className='size-4' /> : <EyeOffIcon className='size-4' />}
                        {resumeData.public ? 'Public' : 'Private'}
                      </button>

                      <button onClick={downloadResume} className='flex items-center p-2 px-6 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-300 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                        <DownloadIcon className='size-4' />
                        Download
                      </button>
                    </div>
              </div>
              <ResumePreview
                data={resumeData}
                template={resumeData.template}
                accentColour={resumeData.accent_color}/>
            
           </div>  
        </div>

      </div>

    </div>
  )
}

export default ResumeBuilder
