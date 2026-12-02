import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import React, { useEffect, useState } from 'react'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { companySelected, InterviewType } from '@/services/Constants'
import { Button } from '@/components/ui/button'
import { ArrowRight, Briefcase, FileText, Clock, Tags, Globe, Lock } from 'lucide-react'


const FormContainer = ({ onHandleInputChange, GoToNext }) => {

    const [interviewType, setInterviewType] = useState([]);
    const [company,setCompany] = useState("");
    
    const AddCompany=(selected) =>{
    if(company === selected){
        setCompany("");
        onHandleInputChange('CompanyName',selected);
    }else{
        setCompany(selected);
         onHandleInputChange('CompanyName',selected);
    }
}

    useEffect(() => {
        if (interviewType) {
            onHandleInputChange('type', interviewType);
        }
    }, [interviewType])

    useEffect(() => {
        if (company) {
            onHandleInputChange('CompanyName', company);
        }
    }, [company])

    const AddInterviewType = (type) => {
        const data = interviewType.includes(type);
        if (!data) {
            setInterviewType(prev => [...prev, type])
        } else {
            const result = interviewType.filter(item => item != type);
            setInterviewType(result);
        }
    }






    

    return (
        <div className='p-6 bg-card rounded-2xl shadow-lg border border-border transition-all duration-200'>

            {/* Job Position */}
            <div className='space-y-3'>
                <div className='flex items-center gap-2'>
                    <Briefcase className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Job Position</h2>
                </div>
                <Input
                    placeholder="e.g. Full Stack Developer"
                    className="border-input-border focus-visible:border-ring bg-input text-foreground placeholder:text-muted-foreground transition-colors"
                    onChange={(event) => onHandleInputChange('jobPosition', event.target.value)}
                />
            </div>





            {/* Job Description */}
            <div className='mt-6 space-y-3'>
                <div className='flex items-center gap-2'>
                    <FileText className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Job Description</h2>
                </div>
                <Textarea
                    placeholder="Enter detailed job description, required skills, and responsibilities"
                    className="h-[180px] border-input-border focus-visible:border-ring bg-input text-foreground placeholder:text-muted-foreground transition-colors resize-none"
                    onChange={(event) => onHandleInputChange('jobDescription', event.target.value)}
                />
            </div>



                    {/*Company Selection */}


<div className='mt-6 space-y-3 mb-3'>
                <div className='flex items-center gap-2'>
                    <Tags className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Select Company</h2>
                </div>
                <p className='text-xs text-muted-foreground'>Select Your Company</p>
                <div className='flex gap-2 flex-wrap'>
                    {companySelected.map((type, index) => (
                        <div
                            key={index}
                            className={`flex items-center cursor-pointer gap-2 px-3 py-2 border rounded-xl transition-all duration-200 hover:scale-105
                                ${company==type.title
                                ? 'bg-primary text-primary-foreground border-primary shadow-lg hover:bg-primary-hover'
                                : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary-hover hover:border-primary/50'
                                }`}
                            onClick={() => AddCompany(type.title)}
                        
                        >
                            <type.icon className='h-4 w-4' />
                            <span className='text-xs'>{type.title}</span>
                        </div>
                    ))}
                </div>
              
            </div>



 {/* Other Company */}
            
            
          {company==="Other" ?<div className='space-y-3'>
                <div className='flex items-center gap-2'>
                    <Briefcase className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Name of Company</h2>
                </div>
                <Input
                    placeholder="Other"
                    className="border-input-border focus-visible:border-ring bg-input text-foreground placeholder:text-muted-foreground transition-colors"
                    onChange={(event) => onHandleInputChange('CompanyName', event.target.value)}
                />
            </div>:null
}




            {/* Interview Duration */}
            <div className='mt-6 space-y-3'>
                <div className='flex items-center gap-2'>
                    <Clock className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Interview Duration</h2>
                </div>
                <Select onValueChange={(value) => onHandleInputChange('duration', value)}>
                    <SelectTrigger className="w-full border-input-border focus:border-ring bg-input text-foreground hover:bg-secondary/60 transition-colors">
                        <SelectValue placeholder="Select Duration" className="text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border text-popover-foreground">
                        <SelectItem value="5 min" className="hover:bg-accent focus:bg-accent">5 min</SelectItem>
                        <SelectItem value="15 min" className="hover:bg-accent focus:bg-accent">15 min</SelectItem>
                        <SelectItem value="30 min" disabled className="text-muted-foreground opacity-60 cursor-not-allowed">
                            <div className="flex items-center justify-between w-full gap-3">
                                <span>30 min</span>
                                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                            </div>
                        </SelectItem>
                        <SelectItem value="45 min" disabled className="text-muted-foreground opacity-60 cursor-not-allowed">
                            <div className="flex items-center justify-between w-full gap-3">
                                <span>45 min</span>
                                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                            </div>
                        </SelectItem>
                        <SelectItem value="60 min" disabled className="text-muted-foreground opacity-60 cursor-not-allowed">
                            <div className="flex items-center justify-between w-full gap-3">
                                <span>60 min</span>
                                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                            </div>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className='mt-6 space-y-3'>

                <div className='flex items-center gap-2'>
                    <Globe className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Interview Language</h2>
                </div>
                <Select onValueChange={(value) => onHandleInputChange('language', value)}>
                    <SelectTrigger className="w-full border-input-border focus:border-ring bg-input text-foreground hover:bg-secondary/60 transition-colors">
                        <SelectValue placeholder="Select Language" className="text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border text-popover-foreground">
                        <SelectItem value="hindi" className="hover:bg-accent focus:bg-accent">Hindi</SelectItem>
                        <SelectItem value="english" className="hover:bg-accent focus:bg-accent">English</SelectItem>
                    </SelectContent>
                </Select>




            </div>





            {/* Interview Type */}
            <div className='mt-6 space-y-3'>
                <div className='flex items-center gap-2'>
                    <Tags className='w-4 h-4 text-primary' />
                    <h2 className='text-sm font-semibold text-card-foreground'>Interview Type</h2>
                </div>
                <p className='text-xs text-muted-foreground'>Select multiple types that apply to your interview</p>
                <div className='flex gap-2 flex-wrap'>
                    {InterviewType.map((type, index) => (
                        <div
                            key={index}
                            className={`flex items-center cursor-pointer gap-2 px-3 py-2 border rounded-xl transition-all duration-200 hover:scale-105 ${interviewType.includes(type.title)
                                ? 'bg-primary text-primary-foreground border-primary shadow-lg hover:bg-primary-hover'
                                : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary-hover hover:border-primary/50'
                                }`}
                            onClick={() => AddInterviewType(type.title)}
                        >
                            <type.icon className='h-4 w-4' />
                            <span className='text-sm font-medium'>{type.title}</span>
                        </div>
                    ))}
                </div>
                {interviewType.length > 0 && (
                    <div className='mt-2 p-3 bg-primary/10 rounded-lg border border-primary/30'>
                        <p className='text-xs text-primary font-medium'>
                            Selected: {interviewType.join(', ')}
                        </p>
                    </div>
                )}
            </div>

            {/* Generate Button */}
            <div className='mt-8 flex justify-end'>
                <Button
                    onClick={() => GoToNext()}
                    className='btn-primary px-6 py-2 transition-all duration-200 hover:scale-105 hover:shadow-lg group'
                >
                    Generate Questions
                    <ArrowRight className='ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200' />
                </Button>
            </div>
        </div>
    )
}

export default FormContainer