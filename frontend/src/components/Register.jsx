// src/components/Register.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [localError, setLocalError] = useState(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setLocalError(null);
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.email.trim()) return "Email is required";
    // simple email check
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Enter a valid email";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    return null;
  };

  const submit = async (e) => {
    e.preventDefault();
    setLocalError(null);

    const v = validate();
    if (v) {
      setLocalError(v);
      return;
    }

    try {
      const res = await dispatch(registerUser(form));
      // redux thunk returns an action with meta.requestStatus
      if (res.meta.requestStatus === "fulfilled") {
        // success — navigate to dashboard
        navigate("/dashboard");
        return;
      }

      // rejected — extract meaningful message
      const payload = res.payload || res.error;
      // payload may be { message: "..." } or a string
      const msg =
        (payload &&
          (payload.message || payload.error || JSON.stringify(payload))) ||
        "Register failed";
      setLocalError(msg);
    } catch (err) {
      setLocalError(err?.message || "Unexpected error");
      // also log full error to console for debugging
      console.error("Register unexpected error:", err);
    }
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <h1>Register</h1>

      <form onSubmit={submit} noValidate>
        <div>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={{
              padding: 10,
              width: "100%",
              boxSizing: "border-box",
              marginBottom: 12,
            }}
          />
        </div>

        <div>
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={{
              padding: 10,
              width: "100%",
              boxSizing: "border-box",
              marginBottom: 12,
            }}
          />
        </div>

        <div>
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={{
              padding: 10,
              width: "100%",
              boxSizing: "border-box",
              marginBottom: 12,
            }}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            style={{ padding: "10px 16px" }}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>
      </form>

      {localError && (
        <div style={{ color: "red", marginTop: 12 }}>
          {typeof localError === "string"
            ? localError
            : JSON.stringify(localError)}
        </div>
      )}
    </div>
  );
}
