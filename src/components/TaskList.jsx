import React, { useState } from "react";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, taskName: "Learn React", isCompleted: false },
    { id: 2, taskName: "Build a To-Do App", isCompleted: false },
    { id: 3, taskName: "Read a Book", isCompleted: true },
  ]);

  const markTaskDone = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isCompleted: true } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Task List</h2>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onMarkDone={markTaskDone} />
      ))}
    </div>
  );
};

export default TaskList;
