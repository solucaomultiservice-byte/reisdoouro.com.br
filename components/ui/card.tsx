
import React from 'react'
export function Card({className='',...props}: React.HTMLAttributes<HTMLDivElement>){
  return <div className={'border rounded-2xl '+className} {...props}/>
}
export function CardHeader({className='',...props}: React.HTMLAttributes<HTMLDivElement>){
  return <div className={'px-4 pt-4 '+className} {...props}/>
}
export function CardTitle({className='',...props}: React.HTMLAttributes<HTMLHeadingElement>){
  return <h3 className={'text-lg font-semibold '+className} {...props}/>
}
export function CardContent({className='',...props}: React.HTMLAttributes<HTMLDivElement>){
  return <div className={'p-4 '+className} {...props}/>
}
