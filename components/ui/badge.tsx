
import React from 'react'
export function Badge({className='',...props}: React.HTMLAttributes<HTMLSpanElement>){
  return <span className={'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full '+className}{...props}/>
}
