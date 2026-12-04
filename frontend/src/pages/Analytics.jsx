import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { Title, Muted, Grid, Card, StatNumber } from "../styles";

export default function Analytics() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [error, setError] = useState("");
  async function loadAnalytics() {
    try {
      const { data: response } = await api.get("/task/getAllTaskStats");
      const s = response.data || {};
      setData({ total: s.totalTasks ?? 0, pending: s.totalPendingTasks ?? 0,
        inProgress: s.totalInProgressTasks ?? 0, completed: s.totalCompletedTasks ?? 0 });
    } catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <>
      <Title>Analytics</Title>
      <Muted>Simple overview of task progress.</Muted>
      {error && <p style={{ color: "#c62828" }}>{error}</p>}
      <Grid style={{ marginTop: 20 }}>
        <Card>
          <Muted>Total</Muted>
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
    </>
  );
}
