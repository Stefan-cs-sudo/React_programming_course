import {useState} from 'react'
export default function Counter (){
const [count,setCount]=useState(0);

return(
<div>
<h3>Counter: {count}</h3>
<button onClick={()=>setCount(current =>current +1)}>
    Increment
</button>
<button onClick={()=>setCount(current =>current -1)}>
    Decrement
</button>
<button onClick={()=>setCount(0)}>
   Reset
</button>


</div>
)

}