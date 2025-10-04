
import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'outline'|'ghost', size?: 'lg'|'md' }
export function Button({ className='', variant, size, ...props }: Props){
  const base='inline-flex items-center justify-center px-4 py-2 font-medium rounded-md transition'
  const sizes= size==='lg' ? 'px-5 py-3 text-base rounded-2xl' : ''
  let style='bg-white/10 hover:bg-white/20 text-white border border-white/20'
  if(variant==='outline') style='border border-neutral-700 text-neutral-200 hover:bg-neutral-900'
  if(variant==='ghost') style='text-neutral-300 hover:text-white'
  return <button className={[base,sizes,style,className].join(' ')} {...props}/>
}
