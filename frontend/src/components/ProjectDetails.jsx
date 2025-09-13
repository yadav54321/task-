import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../store/slices/tasksSlice";
import { useParams } from "react-router-dom";

export default function ProjectDetails() {
  const { id: projectId } = useParams();
  const dispatch = useDispatch();
  const { list: tasks } = useSelector((s) => s.tasks);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (projectId) dispatch(fetchTasks(projectId));
  }, [dispatch, projectId]);

  const add = async () => {
    if (!title.trim()) return;
    await dispatch(createTask({ title, project: projectId }));
    setTitle("");
  };

  const markInProgress = async (task) => {
    await dispatch(
      updateTask({ id: task._id, updates: { status: "in-progress" } })
    );
  };

  const remove = async (task) => {
    if (!window.confirm("Delete this task?")) return;
    await dispatch(deleteTask(task._id));
  };

  return (
    <div>
      <h2>Project Tasks</h2>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={add}>Add Task</button>
      </div>

      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            <strong>{t.title}</strong> — {t.status}
            <button style={{ marginLeft: 8 }} onClick={() => markInProgress(t)}>
              Start
            </button>
            <button style={{ marginLeft: 8 }} onClick={() => remove(t)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
//
