import React from "react";

const TaskItem = ({ task, onMarkDone }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      <span>
        {task.taskName} - {task.isCompleted ? "✔️" : "❌"}
      </span>
      {!task.isCompleted && (
        <button onClick={() => onMarkDone(task.id)} style={{ marginLeft: "10px" }}>
          Mark as Done
        </button>
      )}
    </div>
  );
};

export default TaskItem;
