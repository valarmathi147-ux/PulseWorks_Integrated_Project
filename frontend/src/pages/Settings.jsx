import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
} from "../styles";

export default function Settings() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadUser() {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user); setName(data.user.name || "");
    } catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function save(event) {
    event.preventDefault(); setError(""); setMessage("");
    try {
      const { data } = await api.patch("/user/profile", { name });
      setUser(data.user);
      localStorage.setItem("pulseworks_user", JSON.stringify(data.user));
      setMessage("Profile updated successfully.");
    } catch (err) { setError(getErrorMessage(err)); }
  }

  return (
    <>
      <Title>Settings</Title>
      <Muted>Manage your basic profile details.</Muted>
      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={save}>
          <Field>
            Name
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </Field>
          <Field>
            Email
            <Input value={user.email} disabled />
          </Field>
          <Button>Save Changes</Button>
          {message && <div>{message}</div>}
          {error && <ErrorText>{error}</ErrorText>}
        </Form>
      </Card>
    </>
  );
}
