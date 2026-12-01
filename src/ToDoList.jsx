import {useState} from 'react'

export default function  ToDoList()
{
const [todos,setTodos]=useState([])
const [inputValue,setInputValue]=useState('')

const addTodo=(e)=>
{
    e.preventDefault()
    if(inputValue.trim()!==''&& inputValue.trim().length>9)
    {
        setTodos(currentTodos=>[...currentTodos,{id: Date.now(),text: inputValue , completed:false}])
        setInputValue('')
    }
}

const toggleTodo=(id)=>
{
    setTodos(currentTODOs=>currentTODOs.map(todo=>todo.id===id?{...todo,completed:!todo.completed}:todo))
}

const deleteTodo=(id)=>
{
setTodos(current=>current.filter(todo=>todo.id!=id))

}


return(

    <div id="TODO">
     <header>

        <h1>MY TODO LIST</h1>

        <form onSubmit={addTodo}>
        <label>Introduce a todo(min:10 characters):
        <input 
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value) }
        placeholder="Add a new todo..."
        />
        <button type="submit">Add</button>
        </label>

        </form>

        <div id="LISTOFTDs">
            <ul>
            {todos.map(todo=>(
                <li key={todo.id}>
                    <button
                    type="button"
                    aria-pressed={todo.completed}
                    onClick={()=>toggleTodo(todo.id)}
                    style={{textDecoration:todo.completed?'line-through':'none'}}
                    >{todo.text}</button>
                    <button type='button'
                    onClick={()=>deleteTodo(todo.id)}
                    >Delete Todo</button>
                    </li>
            ))}

            </ul>
            <p> Total todos: {todos.length} | Completed:{todos.filter(todo=>todo.completed ===true ).length}</p>

        </div>
     </header>

    </div>

)
}