import React, { useEffect, useRef, useState } from 'react'

const App = () => {

    const [clr, setclr] = useState('black');
    

    const [length,setLength]=useState(8);
    const [num,setNum]=useState(false);
    const [spc,setSpc]=useState(false);
    const [password,setPassword]=useState("");

    const setpass=(num,spc,length)=>{
        let pass=""
        let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(num){
            str+="0123456789"
        }
        if(spc){
            str+="!@#$%^&*()~`"
        }
        for(let i=1;i<length;i++){
            let char=Math.floor(Math.random()*str.length+1)
            pass=pass+str.charAt(char)
        }
        setPassword(pass)
    }

    let passref=useRef(null)
    
    const copy=()=>{
        passref.current?.select()
        window.navigator.clipboard.writeText(password)
    }

    useEffect(()=>{setpass(num,spc,length)},[length,num,spc])

  return (
    <div className='flex justify-center items-center h-screen w-screen bg-black'>
        <div className='h-[100px] w-[40vw] bg-emerald-800 rounded-xl p-2'>
            <div className='flex justify-between mt-3'>
                <input className='bg-white h-[35px] w-[30vw] pl-5 ml-4 rounded-2xl border-2 border-black'
                type='text'
                placeholder='Password'
                value={password}
                ref={passref}
                />
                <button className={`bg-${clr} text-white p-1 mr-4 h-[35px] w-[50px] rounded-2xl border-2 border-black`} onClick={copy}>copy
                </button>    
            </div>
            <div className='flex justify-between gap-3 mt-3'>
                <input className='ml-5'
                type='range'
                min={5}
                max={500}
                value={length}
                onChange={(e)=>{setLength(e.target.value)}}
                />
                <label className='text-white font-semibold'>Length : {length}</label>
                <input
                type='checkbox'
                onChange={()=>{
                    setNum((prev)=>!prev)
                }}
                />
                <label className='text-white font-semibold'>Numbers</label>
                <input
                type='checkbox'
                onChange={()=>{
                    setSpc((prev)=>!prev)
                }}
                />
                <label className='text-white font-semibold mr-5'>Charecters</label>
            </div>

        </div>
    </div>
  )
}

export default App
