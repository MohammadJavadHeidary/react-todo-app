import React from 'react'
import { IoHeart, IoHeartOutline } from "react-icons/io5";


export default function TodoList({ listOfTodos,deleteTodo,toggleTodo,favoriteTodo }) {
  
  const items = listOfTodos?.map((item) => (
    <li
      key={item.id}
      className=" shadow-md shadow-blue-400  w-[620px] bg-white rounded-lg p-3 mb-3 flex items-center justify-between"
    >
      <p className="text-gray-800 ">{item.text}</p>
      <div className='flex items-center gap-2'>
        <button className="bg-red-600 rounded-lg py-3 px-5 transition-all hover:bg-red-800 shadow-[inset_0_5px_5px_-2px_rgba(0,0,0,0.3),0_5px_4px_-1px_rgba(0,0,0,0.2)]" onClick={()=>{deleteTodo(item.id)}}>Delete</button>
      <button className={`${item.completed ?  'transition-all hover:opacity-85 shadow-[inset_0_5px_5px_-2px_rgba(0,0,0,0.3),0_5px_4px_-1px_rgba(0,0,0,0.2)] flex items-center w-30 h-12 rounded-lg py-3 px-5 bg-green-600 border-2 border-e-blue-950 ' : 'transition-all hover:opacity-85 shadow-[0_5px_4px_-1px_rgba(0,0,0,0.2)] bg-gray-600 w-30 h-12 rounded-lg py-3 px-5'}`} onClick={()=>toggleTodo(item.id)}>
        {item.completed ? 'Completed' : 'Not Done'}
      </button>
      <button className='transition-all hover:bg-blue-100 rounded-full p-1  shadow-[0_20px_25px_-10px_rgba(0,0,0,0.5)]' onClick={()=>{favoriteTodo(item.id)}}>{item.favorite ? <IoHeart className='transition-all w-10 h-10 text-red-700 text-shadow-red-800'/> : <IoHeartOutline className='transition-all w-10 h-10 '/>}</button>
      </div>
    </li>
  ));

 
  return (
    <div className="mt-6 w-2xl border-2 h-[500px] rounded-lg shadow-[inset_0_12px_12px_-1px_rgba(100,10,150,0.2),0px_15px_10px_-1px_rgba(60,0,90,0.4)] overflow-y-scroll">
      <ul className="mx-auto px-3.5 py-2">{items}</ul>
    </div>
  );
}
