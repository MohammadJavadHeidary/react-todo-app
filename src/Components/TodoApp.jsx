import React, { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inpVal, setInpVal] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (!inpVal.trim()) {
      return;
    } else {
      const newTodo = {
        id: Date.now(),
        text: inpVal.slice(0, 25),
        completed: false,
      };
      setTodos([...todos, newTodo]);

      setInpVal("");
    }
  };
  const deleteTodo = () => {};
  const changeFilter = () => {};
  return (
    <div className="flex flex-col items-center mt-8">
      <TodoForm inpVal={inpVal} setInpVal={setInpVal} addTodo={addTodo} />
      <TodoList listOfTodos={todos} />
    </div>
  );
}
