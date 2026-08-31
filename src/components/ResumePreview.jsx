import React from 'react'
import ClassicTemplate from '../assets/templates/ClassicTemplate'
import ModernTemplate from '../assets/templates/ModernTemplate'
import MinimalTemplate from '../assets/templates/MinimalTemplate'
import MinimalImageTemplate from '../assets/templates/MinimalImageTemplate'

const ResumePreview = ({data, template, accentColour, classes = ""}) => {

    const renderTemplate = ()=>{
        switch (template) {
            case "modern":
                return <ModernTemplate data={data} accentColor={accentColour}/>;

            case "minimal":
                return <MinimalTemplate data={data} accentColor={accentColour}/>;

            case "minimal-image":
                return <MinimalImageTemplate data={data} accentColor={accentColour}/>;

            default:
                return <ClassicTemplate data={data} accentColor={accentColour}/>;
        }
    }

  return (
    <div className='w-full bg-transparent'> 
    <div id="resume-preview" className={"bg-white print:shadow-none print:border-none" + classes}>
      {renderTemplate()}
    </div>
      
    <style>
        {`
            @page {
            size: letter;
            margin: 0;
         }

        @media print {
        html,
        body {
            width: 8.5in;
            height: 11in;
            overflow: hidden;
        }

        body * {
            visibility: hidden;
        }

        #resume-preview,
        #resume-preview * {
            visibility: visible;
        }

        #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 0;
            background: none !important;
            box-shadow: none !important;
            border: none !important;
        }
        }
       `}
    </style>

    </div>
  )
}

export default ResumePreview