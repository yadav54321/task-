import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, createProject } from "../store/slices/projectsSlice";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((s) => s.projects);
  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const add = async () => {
    if (!title.trim()) return;
    await dispatch(createProject({ title, description: "" }));
    setTitle("");
  };

  return (
    <div>
      <h2>Projects</h2>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="New project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={add}>Add</button>
      </div>

      {loading && <div>Loading...</div>}
      <ul>
        {list.map((p) => (
          <li key={p._id}>
            <Link to={`/projects/${p._id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
