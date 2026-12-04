import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Button,
  TaskGrid,
  Card,
  Badge,
  Row,
  Select,
  SecondaryButton,
  Empty,
  ErrorText,
} from "../styles";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function load() {
    try {
      const [tasksResponse, meResponse] = await Promise.all([
        api.get("/task/getAllTasks"), api.get("/auth/me"),
      ]);
      setTasks(tasksResponse.data.data || []);
      setRole(meResponse.data.user.role);
    } catch (err) { setError(getErrorMessage(err)); }
  }

  async function status(id, nextStatus) {
    try { await api.patch(`/task/${id}/status`, { status: nextStatus }); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  async function remove(id) {
    try { await api.delete("/task/deleteTask", { data: { id } }); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>{role === "admin" ? "All Tasks" : "My Tasks"}</Title>
          <Muted>View and manage task progress.</Muted>
        </div>
        {role === "admin" && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>
      {error && <ErrorText>{error}</ErrorText>}
      {tasks.length === 0 ? (
        <Empty>No tasks found.</Empty>
      ) : (
        <TaskGrid>
          {tasks.map((task) => (
            <Card key={task._id}>
              <Row>
                <Badge $type={task.priority}>
                  {task.priority?.toUpperCase()}
                </Badge>
                <Badge>{task.status?.replace("-", " ").toUpperCase()}</Badge>
              </Row>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <Muted>Assigned to: {task.assignedTo?.name || "—"}</Muted>
              {role === "admin" ? (
                <Row style={{ marginTop: 14 }}>
                  <SecondaryButton onClick={() => remove(task._id)}>
                    Delete
                  </SecondaryButton>
                </Row>
              ) : (
                <Row style={{ marginTop: 14 }}>
                  <Select
                    value={task.status}
                    onChange={(event) => status(task._id, event.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </Select>
                </Row>
              )}
            </Card>
          ))}
        </TaskGrid>
      )}
    </>
  );
}
