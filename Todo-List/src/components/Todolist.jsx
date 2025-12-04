import React, { useState, useEffect } from "react";
import todo_icon from "../assets/todo_icon.png";
import Todo from "./Todo";
import TodoCard from "./TodoCard";

const Todolist = () => {
  const [tasks, setTask] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );
  const [newTask, setNewTask] = useState("");
  const [cardDetails, setCardDetails] = useState(null);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const handleInput = (event) => {
    setNewTask(event.target.value);
  };
  const addTask = () => {
    const trimmmedTask = newTask.trim();
    if (trimmmedTask !== "") {
      const newTodo = {
        id: String(Date.now()),
        text: trimmmedTask,
        details: {},
        time: "",
        isComplete: false,
      };
      setTask((t) => [...t, newTodo]);
      setNewTask("");
    }
  };

  const deleteNote = (id) => {
    setTask(tasks.filter((task) => task.id !== id));
  };

  const toggle = (id) => {
    setTask(
      tasks.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  };

  const handleUpdateTask = (text, id) => {
    const foundTask = tasks.find((task) => task.id === id);
    if (foundTask) {
      foundTask.text = text;
    }
  };

  const handleOpenCard = (id) => {
    const foundTask = tasks.find((task) => task.id === id);
    if (foundTask) {
      setCardDetails(foundTask);
      setIsCardOpen(true);
    }

    console.log(foundTask);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    const root = window.document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  });
  return (
    <div className="bg-white relative place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl dark:bg-black text-black dark:text-white">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-black dark:text-white cursor-pointer hover:bg-gray-400 transition delay-150 duration-300 ease-in-out"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
      {isCardOpen && (
        <TodoCard
          taskDetails={cardDetails}
          handleClose={() => setIsCardOpen(false)}
        />
      )}
      <div className="flex items-center mt-7 gap-2">
        <img className="w-8" src={todo_icon} alt="" />
        <h1 className="text-3xl font-semibold">To-Do List</h1>
      </div>
      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2
        placeholder:text-slate-600"
          type="text"
          value={newTask}
          onChange={handleInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
          placeholder="Add your task"
        />
        <button
          className="border-none rounded-full bg-orange-600 w-32 h-14 text-white text-lg font-medium cursor-pointer"
          onClick={addTask}
        >
          ADD +
        </button>
      </div>

      <div className="flex items-center my-3 gap-2">
        <ul className="space-y-4 w-full">
          {[...tasks].reverse().map((task) => (
            <Todo
              key={task.id}
              task={task}
              toggle={toggle}
              deleteNote={deleteNote}
              handleUpdateTask={handleUpdateTask}
              handleOpenCard={handleOpenCard}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todolist;
