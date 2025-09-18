import React from "react";

function TaskItem({ task, toggleTask }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <button onClick={() => toggleTask(task.id)}>
        {task.completed ? "Mark Pending" : "Mark Completed"}
      </button>
    </div>
  );
}

export default TaskItem;
