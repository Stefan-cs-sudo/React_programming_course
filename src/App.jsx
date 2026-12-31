import { useState } from 'react'
import './App.css'
import ToDoList from './ToDoList.jsx'
import Welcome from './Welcome.jsx'

function App() {  
  
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Welcome name="hello " age={25}/>
    </div>

    </>
  )

}

export default App
