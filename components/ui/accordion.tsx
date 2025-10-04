
import React, {useState} from 'react'
export function Accordion({children}:{children:React.ReactNode}){return <div>{children}</div>}
export function AccordionItem({children}:{children:React.ReactNode}){return <div className='border-b border-neutral-800'>{children}</div>}
export function AccordionTrigger({children}:{children:React.ReactNode}){
  const [open,setOpen]=useState(false)
  return <button onClick={()=>setOpen(!open)} className='w-full text-left py-3 font-medium text-neutral-200'>{children}</button>
}
export function AccordionContent({children}:{children:React.ReactNode}){return <div className='pb-4 text-neutral-300'>{children}</div>}
