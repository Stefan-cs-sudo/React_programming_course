import {useState} from 'react'

export default function NameForm()
{
const [name,setName]= useState('')
const [submittedName, setSubmittedName]=useState('')


const handa=(eventHandler)=>
{
eventHandler.preventDefault()
setSubmittedName(name)
}
    
return(

<div>
  <form onSubmit={handa}>
      <label>
         Enter your name:
         <input 
         type ="text"
         value={name}
         onChange={(e)=>setName(e.target.value)}
         placeholder="Your name here..."
        />
     </label>
     <button type="submit"> Submit</button>
   </form>


{submittedName && (
<p> Hello, {submittedName}! Nice to see you</p>
)}
</div>
     )
}