import React, { useEffect, useRef, useState } from "react";

import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete.png";
import tick from "../assets/tick.png";

// icons ------------------------
import { FiEdit } from "react-icons/fi";
import { LuSave } from "react-icons/lu";
import { FaCaretRight } from "react-icons/fa";

function Todo({ toggle, deleteNote, task, handleUpdateTask, handleOpenCard }) {
  const [text, setText] = useState(task.text);
  const [isEditable, setIsEditable] = useState(false);
  const inputRef = useRef(null);

  function handleEditTask() {
    if (isEditable) {
      // save in parent
      handleUpdateTask(text, task.id);
      setIsEditable(false);
    } else {
      // make the input editable
      setIsEditable(true);
    }
  }

  useEffect(() => {
    if (isEditable) {
      console.log(inputRef);
      inputRef.current.focus();
    }
  }, [isEditable]);

  return (
    <li key={task.id} className="flex justify-between items-center">
      <div className="flex items-center cursor-pointer">
        <img
          src={task.isComplete ? tick : not_tick}
          alt=""
          className="w-7"
          onClick={() => toggle(task.id)}
        />

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          // readOnly={!isEditable}
          disabled={!isEditable}
          className={`text-slate-700 ml-4 text-[17px] outline-0 border-b-2 duration-150
                 ${isEditable ? "border-gray-300" : "border-transparent"} ${
            task.isComplete ? "line-through" : ""
          }`}
          ref={inputRef}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEditTask();
          }}
        />
      </div>
      <div id="buttons" className="flex gap-4 items-center ">
        <button onClick={handleEditTask}>
          {isEditable ? (
            <LuSave size={20} className="text-gray-500 cursor-pointer" />
          ) : (
            <FiEdit size={20} className="text-gray-500 cursor-pointer" />
          )}
        </button>
        <img
          src={delete_icon}
          className="w-4 h-4 cursor-pointer "
          onClick={() => deleteNote(task.id)}
        />
        <button onClick={() => handleOpenCard(task.id)}>
          <FaCaretRight size={20} />
        </button>
      </div>
    </li>
  );
}

export default Todo;
