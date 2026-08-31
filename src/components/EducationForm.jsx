import React from 'react'
import { GraduationCap, Plus, Trash2 } from 'lucide-react';
const EducationForm = ({data, onChange}) => {

    const addEducation = () => {
    const newEducation = {
        institution: '',
        degree: '',
        field: '',
        graduation_date: '',
        gpa: ''
    };
    onChange([...data, newEducation]);
}

const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
}

const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
}

  return (
    <div className='space-y-6'> 
    <div  className='flex items-center justify-between'>
        <div>
            <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Education</h3>
            <p className='text-sm text-gray-600'>Add details about your educational background.</p>
        </div>
        <button type="button" onClick={addEducation} className='flex items-center gap-2 px-3 py-1 bg-blue-100 text-sm text-blue-600 rounded-lg hover:bg-blue-200 transition-colors'>
            <Plus className='size-4 text-blue-600' />
            Add Education
        </button>
     </div>

    {data.length === 0 ? (
        <div className='py-8 text-center text-gray-500'>
            <GraduationCap className='w-12 h-12 mx-auto mb-3 text-gray-400' />
            <p className='text-sm'>No education added yet. Click "Add Education" to start.</p>
        </div>
    ) : (<div className='space-y-4'>
        {data.map((education, index) => (
            <div key={index} className='border border-gray-300 rounded-lg p-4 space-y-3'>
                <div className='flex justify-between items-start'>
                    <h4>Education #{index + 1}</h4>
                    <button type="button" className='text-red-500 hover:text-red-700 transition-colors' onClick={() => removeEducation(index)}>
                        <Trash2 className='size-4'/>
                    </button>
                </div>

                <div className='grid md:grid-cols-2 gap-3'>
                    <input type="text" value={education.institution || ""} onChange={(e) => updateEducation(index, 'institution', e.target.value)} placeholder="Institution Name" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="text" value={education.degree || ""} onChange={(e) => updateEducation(index, 'degree', e.target.value)} placeholder="Degree" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="text" value={education.field || education.field_of_study || ""} onChange={(e) => updateEducation(index, 'field', e.target.value)} placeholder="Field of Study" className='px-3 py-2 text-sm rounded-lg' />
                    <input type="month" value={education.graduation_date || education.grad_date || ""} onChange={(e) => updateEducation(index, 'graduation_date', e.target.value)} placeholder="Graduation Date" className='px-3 py-2 text-sm rounded-lg disabled:bg-gray-100' />
                </div>

                
                    <input type="text" value={education.gpa || ""} onChange={(e) => updateEducation(index, 'gpa', e.target.value)} placeholder="GPA (optional)" className='px-3 py-2 text-sm rounded-lg' />
                    
                
            </div>
        ))}

    </div>)}
      
    </div>
  )
}

export default EducationForm