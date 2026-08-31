import { BriefcaseBusiness, Mail, MapPin, Phone, User, Link, Globe } from 'lucide-react'
import React from 'react'

const PersonalInfoForm = ({data, onChange, removeBackground, setRemoveBackground}) => {
  const safeData = data || {}
  
  const handleChange = (field, value)=> {
    onChange({...safeData, [field]:value})

  }

  const fields = [
    { name: 'full_name', label: 'Full name', icon: User, type: "text", placeholder: 'Your full name' , required: true},
    { name: 'email', label: 'Email',  icon: Mail, placeholder: 'you@example.com', type: 'email' , required: true },
    { name: 'phone', label: 'Phone', icon: Phone, placeholder: 'Your phone number', type: 'tel' },
    { name: 'location', label: 'Location', icon: MapPin, placeholder: 'City, Country', type: "text" },
    { name: 'profession', label: 'Profession', icon: BriefcaseBusiness, type: "text", placeholder: 'e.g. Full Stack Developer' },
    { name: 'linkedin', label: 'LinkedIn URL', icon: Link, placeholder: 'https://linkedin.com/in/your-name', type: 'url' },
    { name: 'website', label: 'Website URL', icon: Globe,  placeholder: 'https://yourwebsite.com', type: 'url' },
  ]
  
    return (
    <div> 
      <h3 className='text-lg font-semibold text-gray-900'>Personal Information</h3>
      <p className='text-sm text-gray-600'>Get Started with Personal Information</p>
      <div className='flex items-center gap-2'>
        <label>
            {safeData.image ? (
            <img src={typeof safeData.image === 'string' ? safeData.image : URL.createObjectURL(safeData.image)} alt="user-image" className='w-16 h-16 rounded-full object-cover mt-5 ring  ring-slate-300 hover:opacity-80'/>
            ) : (
                <div className='inline-flex items-center gap-2  mt-5 text-slate-600 hover:text-slate-700 cursor-pointer'>
                    <User className='size-10 p-2.5 border rounded-full'/>
                    Upload user image
                </div>
            )}
            <input type="file" accept="image/jpeg, image/png" className='hidden' onChange={(e)=>handleChange("image", e.target.files[0])}/>
        </label>
        {safeData.image && (
            <div className='flex flex-col gap-1 pl-4 text-sm'>
                <p>Remove Background</p>
                <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                    <input type="checkbox" className='peer sr-only' onChange={()=>setRemoveBackground(prev => !prev)} checked={removeBackground}/>
                    <div className='w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-purple-600 transition-colors duration-200'>
                    </div>
                    <span className='dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4'></span>
                </label>
            </div>
        )}
      </div>
      <div className='mt-6 space-y-4'>
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name}  className='space-y-1 mt-5'>
              <label className='flex items-center gap-2 text-sm font-medium text-gray-600'>
                <Icon className='size-4'/>
                {field.label}
                {field.required && <span className='text-red-500'>*</span>}
              </label>
              <input type={field.type} value={safeData[field.name] || ""} onChange={(e)=>handleChange(field.name, e.target.value)} className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100' placeholder={field.placeholder} required={field.required}/>

            </div>
          )
        })}

      </div>

        



    </div>
  )
}

export default PersonalInfoForm
