import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function PasswordInput({value, onChange, ...rest}) {
    const [showPassword, setShowPassword] = useState(false);

  return (
    <div className='border border-dark-gray flex items-center py-2 px-3 rounded-md justify-between'>
        <input type={showPassword ? 'text' : 'password'} value={value} onChange={onChange} className='placeholder:text-sm outline-none w-full' {...rest}/>
        <button type="button" className='cursor-pointer hover:text-dark-gray' onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>
            {showPassword ? <Eye/> : <EyeOff/>}
        </button>
    </div>
  )
}

export default PasswordInput