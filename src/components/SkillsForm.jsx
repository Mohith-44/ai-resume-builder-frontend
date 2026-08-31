import { Plus, Sparkles, X } from 'lucide-react';
import React, { useState } from 'react'

const SkillsForm = ({data, onChange}) => {
    const skills = Array.isArray(data) ? data : [];
    const [newSkill, setNewSkill] = useState('');

    const addSkill = () => {
        const trimmedSkill = newSkill.trim();
        if (trimmedSkill !== '' && !skills.includes(trimmedSkill)) {
            onChange([...skills, trimmedSkill]);
            setNewSkill('');
        }
    }

    const removeSkill = (indexToRemove) => {
        onChange(skills.filter((_, index) => index !== indexToRemove));
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

  return (
    <div className='space-y-4'> 
    <div>
        <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Skills</h3>
        <p className='text-sm text-gray-500'>Add your technical and soft skills.</p>
    </div>
    <div className='flex gap-2'>
        <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter a skill..."
            className='flex-1 px-3 py-2 text-sm'
        />
        <button type='button' onClick={addSkill} disabled={!newSkill.trim()} className='flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
            <Plus className='size-4' /> Add
        </button>
    </div>
    {skills.length > 0 ? (
        <div className='flex flex-wrap gap-2'>
            {skills.map((skill, index) => (
                <span key={index} className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm'>
                    {skill}
                    <button type='button' onClick={() => removeSkill(index)} className='ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors'>
                       <X className='h-4 w-4' />
                    </button>
                </span>
            ))}

        </div>
    ) : (
        <div className='py-6 text-center text-gray-500'>
            <Sparkles className='w-10 h-10 mx-auto mb-2 text-gray-300'/>
            <p className='text-gray-500 text-sm'>No skills added yet.</p>
            <p className='text-gray-500 text-sm'>Add some skills to get started!</p>
        </div>
    )}

    <div className='bg-blue-50 p-3 rounded-lg'>
        <p className='text-gray-500 text-sm'><strong>Tip:</strong> Add your skills to showcase your expertise.</p>
    </div>
      
    </div>
  )
}


export default SkillsForm