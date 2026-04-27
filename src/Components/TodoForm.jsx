import React from 'react'

export default function TodoForm({inpVal,setInpVal,addTodo}) {
  const handleSubmit = (e)=>{
    e.preventDefault()
    addTodo()
  }
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder='pls Enter Task...' value={inpVal} onChange={(e)=>setInpVal(e.target.value)} />
      <button type='submit'>add to task</button>
    </form>
  )
}
