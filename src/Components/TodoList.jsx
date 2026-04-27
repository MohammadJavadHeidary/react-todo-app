import React from 'react'

export default function TodoList({ listOfTodos,deleteTodo }) {
  
  const items = listOfTodos?.map((item) => (
    <li
      key={item.id}
      className=" shadow-md shadow-blue-400 w-[620px] bg-white rounded-lg p-3 mb-3 flex items-center justify-between"
    >
      <p className="text-gray-800 ">{item.text}</p>
      <button className="bg-red-600 rounded-lg py-3 px-5 transition-all hover:bg-red-800 shadow-[inset_0_5px_5px_-2px_rgba(0,0,0,0.3),0_5px_4px_-1px_rgba(0,0,0,0.2)]" onClick={()=>{deleteTodo(item.id)}}>Delete</button>
    </li>
  ));

 
  return (
    <div className="mt-6 w-2xl border-2 h-[500px] rounded-lg shadow-[inset_0_12px_12px_-1px_rgba(100,10,150,0.2),0px_15px_10px_-1px_rgba(60,0,90,0.4)] overflow-y-scroll">
      <ul className="mx-auto px-3.5 py-2">{items}</ul>
    </div>
  );
}
