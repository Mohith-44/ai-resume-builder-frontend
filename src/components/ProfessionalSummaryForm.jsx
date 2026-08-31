import { Loader2, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import api from '../configs/api'

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {

  const {token} =  useSelector(state => state.auth)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSummary = async () => {
    try {
      if (!data || !data.trim()) {
        toast.error('Please write a summary first so AI can improve it.')
        return
      }

      setIsGenerating(true)
      const prompt = `Rewrite this professional summary for a resume. Keep the original meaning, improve clarity and impact, and make it ATS-friendly. Use 2-4 strong sentences, no fluff, no invented facts. Summary: "${data.trim()}"`

      const response = await api.post('/api/ai/enhance-pro-sum', { userContent: prompt }, { headers: { Authorization: token } })
      const enhancedContent = response?.data?.enhancedContent || data

      setResumeData(prev => ({ ...prev, professional_summary: enhancedContent }))
      onChange(enhancedContent)
      toast.success('Professional summary enhanced successfully.')
    } catch (error) {
      console.error('AI enhancement error:', error)
      toast.error(error?.response?.data?.message || error.message || 'Something went wrong while enhancing the summary.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className='space-y-4'> 
     <div className='flex items-center justify-between'>
        <div>
            <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
            <p className='text-sm text-gray-600'>Add a brief overview of your professional background and key achievements.</p>
        </div>
        <button disabled={isGenerating} onClick={generateSummary} className='flex items-center gap-2 px-3 py-1 bg-blue-100 text-sm text-blue-600 rounded-lg hover:bg-blue-200 transition-colors disabled:opacity-50'>
          {isGenerating ? (<Loader2 className='size-4 animate-spin'/>) : (<Sparkles className='size-4 text-blue-600' />)}
            {isGenerating ? "Enhancing...." : "AI Enhance"}
            
        </button>
     </div>

     <div className='mt-6'>
        <textarea value={data || ""} onChange={(e) => onChange(e.target.value)} className='w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none' placeholder='Write a brief summary of your professional background and key achievements...' rows={7} />
        <p className='text-xs text-gray-500 max-w-4/5 mx-auto text-center'>Tip: Highlight your most relevant skills and accomplishments.</p>
     </div>
      
    </div>
  )
}

export default ProfessionalSummaryForm