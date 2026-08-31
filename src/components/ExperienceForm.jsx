import { Briefcase, Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../configs/api';

const ExperienceForm = ({data, onChange}) => {

    const {token} = useSelector(state => state.auth)
    const [generatingIndex, setGeneratingIndex] = useState(-1)

const addExperience = () => {
    const newExperience = {
        company: '',
        position: '',
        start_date: '',
        end_date: '',
        description: '',
        is_current: false,
    };
    onChange([...data, newExperience]);
}

const removeExperience = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
}

const updateExperience = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
}

const generateDescription = async (index) => {
    const experience = data[index]

    if (!experience) return

    if (!experience.position || !experience.company) {
        toast.error('Please add the company and position before enhancing the description.')
        return
    }

    setGeneratingIndex(index)

    try {
        const prompt = `Rewrite this job description for a resume. Keep the original responsibilities and achievements, improve clarity, and make it ATS-friendly. Use professional language and strong action verbs. Company: ${experience.company}. Position: ${experience.position}. Existing description: "${experience.description || ''}"`

        const response = await api.post('/api/ai/enhance-job-desc', { userContent: prompt }, { headers: { Authorization: token } })
        const enhancedDescription = response?.data?.enhancedContent || response?.data?.enhanceContent || experience.description

        if (!enhancedDescription || !String(enhancedDescription).trim()) {
            toast.error('AI returned an empty job description.')
            return
        }

        updateExperience(index, 'description', enhancedDescription)
        toast.success('Job description enhanced successfully.')
    } catch (error) {
        console.error('AI description enhancement error:', error)
        toast.error(error?.response?.data?.message || error.message || 'Something went wrong while enhancing the description.')
    } finally {
        setGeneratingIndex(-1)
    }
}

  return (
    <div className='space-y-6'> 
    <div  className='flex items-center justify-between'>
        <div>
            <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Experience</h3>
            <p className='text-sm text-gray-600'>Add details about your work history and key responsibilities.</p>
        </div>
        <button type="button" onClick={addExperience} className='flex items-center gap-2 px-3 py-1 bg-blue-100 text-sm text-blue-600 rounded-lg hover:bg-blue-200 transition-colors'>
            <Plus className='size-4 text-blue-600' />
            Add Experience
        </button>
     </div>

    {data.length === 0 ? (
        <div className='py-8 text-center text-gray-500'>
            <Briefcase className='w-12 h-12 mx-auto mb-3 text-gray-400' />
            <p className='text-sm'>No experience added yet. Click "Add Experience" to start.</p>
        </div>
    ) : (<div className='space-y-4'>
        {data.map((experience, index) => (
            <div key={index} className='border border-gray-300 rounded-lg p-4 space-y-3'>
                <div className='flex justify-between items-start'>
                    <h4>Experience #{index + 1}</h4>
                    <button type="button" className='text-red-500 hover:text-red-700 transition-colors' onClick={() => removeExperience(index)}>
                        <Trash2 className='size-4'/>
                    </button>
                </div>

                <div className='grid md:grid-cols-2 gap-3'>
                    <input type="text" value={experience.company || ""} onChange={(e) => updateExperience(index, 'company', e.target.value)} placeholder="Company Name" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="text" value={experience.position || ""} onChange={(e) => updateExperience(index, 'position', e.target.value)} placeholder="Position" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="month" value={experience.start_date || ""} onChange={(e) => updateExperience(index, 'start_date', e.target.value)} placeholder="Start Date" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="month" disabled={experience.is_current} value={experience.end_date || ""} onChange={(e) => updateExperience(index, 'end_date', e.target.value)} placeholder="End Date" className='px-3 py-2 text-sm rounded-lg disabled:bg-gray-100' />
                </div>

                <label className='flex items-center gap-2'>
                    <input type="checkbox" checked={experience.is_current || false} onChange={(e) => updateExperience(index, 'is_current', e.target.checked)} className='rounded border-gray-300 text-blue-500 focus:ring-blue-500' />
                    <span className='text-sm text-gray-700'>Currently Working</span>
                </label>

                <div className='space-y-2'>
                    <div className='flex justify-between items-center'>
                        <label className='text-sm font-medium text-gray-700'>Job Description</label>
                        <button onClick={()=>generateDescription(index)} disabled={generatingIndex === index || !experience.position || !experience.company} className='flex items-center gap-1 px-2 py-1 bg-blue-100 text-xs text-blue-600 rounded hover:bg-blue-200 transition-colors' >
                            {generatingIndex === index ? (
                                <Loader2 className='w-3 h-3 animate-spin'/>
                            ) : (
                                <Sparkles className='w-3 h-3'/>
                            )}
                            
                            Enhance with AI
                        </button>
                    </div>
                    <textarea value={experience.description || ""} onChange={(e) => updateExperience(index, 'description', e.target.value)} placeholder="Describe your responsibilities and achievements..." className='w-full px-3 py-2 border text-sm rounded-lg resize-none' rows={4} />
                </div>
            </div>
        ))}

    </div>)}
      
    </div>
  )
}

export default ExperienceForm
