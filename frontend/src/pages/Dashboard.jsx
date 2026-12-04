import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Grid,
  Card,
  StatNumber,
  Button,
} from "../styles";

export default function Dashboard() {
  const [error, setError] = useState("");
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const nav = useNavigate();

  async function loadDashboard() {
    try {
      const { data: response } = await api.get("/task/getAllTaskStats");
      const s = response.data || {};
      setData({ total: s.totalTasks ?? 0, pending: s.totalPendingTasks ?? 0,
        inProgress: s.totalInProgressTasks ?? 0, completed: s.totalCompletedTasks ?? 0 });
    } catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>Dashboard</Title>
          <Muted>Simple task management for your workspace.</Muted>
        </div>
        <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
      </HeaderRow>
      {error && <p style={{ color: "#c62828" }}>{error}</p>}
      <Grid>
        <Card>
          <Muted>Total Tasks</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>
        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>
        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>
        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>
      <Card>
        <h3>Quick overview</h3>
        <p>Use Tasks to manage work in your workspace.</p>
      </Card>
    </>
  );
}
