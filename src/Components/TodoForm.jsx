import React from "react";

export default function TodoForm({ inpVal, setInpVal, addTodo }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo();
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-1.5">
      <input
        className="shadow-lg rounded-2xl overflow-hidden py-3 px-4 w-lg shadow-amber-300"
        type="text"
        placeholder="Enter Task..."
        value={inpVal}
        onChange={(e) => setInpVal(e.target.value)}
      />
      <button className="border-2 border-b-emerald-950 text-xl p-3 bg-emerald-500 rounded-3xl shadow-[inset_0_12px_12px_-2px_rgba(0,100,10,0.6),0px_15px_10px_-1px_rgba(6,110,0,0.4)] transition-all hover:shadow-[inset_0_12px_12px_-2px_rgba(0,100,10,0.7),0px_15px_10px_-1px_rgba(6,110,0,0.5)] active:scale-95" type="submit">add to task</button>
    </form>
  );
}
