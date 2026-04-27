import React, { useState } from 'react'
import TodoForm from './TodoForm'

export default function TodoApp() {
    const [todos,setTodos] = useState([])
    const [inpVal,setInpVal] = useState('')
    const [filter,setFilter] = useState("all")

    const addTodo =()=>{
       if(!todos.trim()){
        return;
       }else{
        const newTodo= {
            id : Date.now(),
            text : inpVal,
            completed:false
        }
        setTodos([...todos,newTodo]);

        setInpVal('')
       }
    }
    const deleteTodo = ()=>{

    }
    const changeFilter = ()=>{

    }
  return (
    <div>
        <TodoForm inpVal={inpVal} setInpVal={setInpVal} addTodo={addTodo}/>
    </div>
  )
}
