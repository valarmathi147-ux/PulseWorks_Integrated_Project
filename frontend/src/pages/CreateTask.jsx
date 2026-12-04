import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Textarea,
  Select,
  Button,
  ErrorText,
} from "../styles";

export default function CreateTask() {
  const nav = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignedTo: "",
  });
  const [error, setError] = useState("");

  async function loadUsers() {
    try { const { data } = await api.get("/user/getAllUsers"); setUsers(data.data || []); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault(); setError("");
    try {
      await api.post("/task/createTask", {
        taskName: form.title, taskDescription: form.description,
        priority: form.priority, assignTo: form.assignedTo,
      });
      nav("/tasks");
    } catch (err) { setError(getErrorMessage(err)); }
  }

  return (
    <>
      <Title>Create Task</Title>
      <Muted>Assign a task to a user.</Muted>
      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={submit}>
          <Field>
            Title
            <Input name="title" value={form.title} onChange={change} required />
          </Field>
          <Field>
            Description
            <Textarea
              name="description"
              value={form.description}
              onChange={change}
              required
            />
          </Field>
          <Field>
            Priority
            <Select name="priority" value={form.priority} onChange={change}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </Field>
          <Field>
            Assign to
            <Select
              name="assignedTo"
              value={form.assignedTo}
              onChange={change}
              required
            >
              <option value="">Select user</option>
              {users
                .filter((user) => user.status !== false)
                .map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
            </Select>
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Create &amp; Assign Task</Button>
        </Form>
      </Card>
    </>
  );
}
