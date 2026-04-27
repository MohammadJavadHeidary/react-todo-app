import React, { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import useLocalStorage from "../Hooks/useLocalStorage";

export default function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos",[]);
  const [inpVal, setInpVal] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    if (filter === "favorite") return todo.favorite;
    return true;
  });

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

  const changeFilter = (type) => {
    setFilter(type);
  };
  return (
    <div className="flex flex-col items-center mt-8">
      <TodoForm inpVal={inpVal} setInpVal={setInpVal} addTodo={addTodo} />
      <div className="flex  items-center justify-between gap-8">
        <p className="transition-all mt-4 text-4xl text-white bg-black rounded-2xl w-50 text-center  py-3 px-3">{`${filter === "all" ? "all" : filter === "active" ? "active" : filter === "completed" ? "completed" : "favorite"}`}</p>
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => changeFilter("all")}
            className="transition-all hover:scale-90 px-4 py-2 bg-gray-200 rounded-lg"
          >
            All
          </button>

          <button
            onClick={() => changeFilter("active")}
            className="transition-all hover:scale-90 px-4 py-2 bg-blue-200 rounded-lg"
          >
            Active
          </button>

          <button
            onClick={() => changeFilter("completed")}
            className="transition-all hover:scale-90 px-4 py-2 bg-green-200 rounded-lg"
          >
            Completed
          </button>

          <button
            onClick={() => changeFilter("favorite")}
            className="transition-all hover:scale-90 px-4 py-2 bg-pink-200 rounded-lg"
          >
            Favorite
          </button>
        </div>
      </div>

      <TodoList
        listOfTodos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        favoriteTodo={favoriteTodo}
      />
    </div>
  );
}
