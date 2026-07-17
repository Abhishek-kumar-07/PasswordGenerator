import { useState, useCallback, useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [characters, setCharacters] = useState(false)
  const [Password,setPassword] = useState("")

  /// useRef hook

  const passwordRef = useRef(null)

  const passwordgenerator = useCallback (() =>{
    let pass = ''
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) str += "0123456789"
    if (characters) str += "@!#$^&?~:"

    for (let i = 1; i <= length; i++) {
    let char =Math.floor(Math.random()*str.length+1 )

    pass += str.charAt(char)
      
    }
    setPassword(pass)
      
   
  },
  [length,number,characters,setPassword])

  const copyPasswordToClipoard = useCallback (()=>
  {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(Password)
  } ,[Password])

  useEffect(()=>{
    passwordgenerator()
  },[length,characters,number,passwordgenerator])

  return (
<>
<div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-pink-500 bg-gray-800'>

  <h1 className='text-white text-center my-3'>Password Generator</h1>

  <div className=' flex flex-shadow rounded-lg overflow-hidden mb-4'>
    
    <input 
    type="text" 
    value={Password}
    className='outline-none w-full py-1 px-3 bg-white hover:bg-amber-100'
    placeholder='Password'
    readOnly
    ref={passwordRef}
    />

<button  
onClick={copyPasswordToClipoard}
className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-amber-400'>
      Copy
</button>

</div>

<div className='flex text-sm gap-x-2'>
<div className='flex items-center gap-x-1'>
  <input 
  type="range"
  min={8}
  max={100} 
  value={length}
  className='cursor-pointer'
  onChange={(e) =>{setLength(e.target.value)}}
  />
  <label>Length:{length}</label>
</div>

<div className='flex items-center gap-x-1'>
  <input
  type="checkbox"
  defaultChecked={number}
  id="numberInput"
  onChange={()=>
  {
    setNumber((prev)=>!prev);
  }}
  />
  <label>Numbers</label>
</div>

<div className='flex items-center gap-x-1'>
  <input
  type="checkbox"
  defaultChecked={characters}
  id="charactersInput"
  onChange={()=>
  {
    setCharacters((counter)=>!counter);
  }}
  />
  <label>Characters</label>
</div>
</div>
   </div>
</>
  )
}
 
export default App
