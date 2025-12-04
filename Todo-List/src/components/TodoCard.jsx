import React, { useEffect, useState } from "react";

function TodoCard({ taskDetails, handleClose, handleUpdate }) {
  const [localData, setLocalData] = useState(taskDetails);

  useEffect(() => {
    setLocalData(taskDetails);
  }, [taskDetails]);
  return (
    <div
      className=" absolute left-120 h-100 w-70 rounded-lg bg-amber-400
        p-4 overflow-y-scroll
    "
    >
      <button
        onClick={handleClose}
        id="close-button"
        className="absolute right-2 top-2 h-6  w-6 hover:outline-2"
      >
        X
      </button>
      <input type="text" value={localData.text} />
      <input type="text" value={localData.time || "12:45 12/02/2025"} />
      <input type="text" value={localData.details || "Add more details"} />
    </div>
  );
}

export default TodoCard;
