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
        favorite: false,
      };
      setTodos([...todos, newTodo]);

      setInpVal("");
    }
  };
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  const favoriteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, favorite: !todo.favorite } : todo,
      ),
    );
  };

  const changeFilter = () => {
    
  };
  return (
    <div className="flex flex-col items-center mt-8">
      <TodoForm inpVal={inpVal} setInpVal={setInpVal} addTodo={addTodo} />
      <TodoList listOfTodos={todos} deleteTodo={deleteTodo} toggleTodo={toggleTodo} favoriteTodo={favoriteTodo} />
    </div>
  );
}
